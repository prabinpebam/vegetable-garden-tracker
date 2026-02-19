import React, { useEffect, useState } from 'react';
import styles from './TipsFeed.module.css';
import { Card, Badge, Button, Input } from '../../components/ui';
import { ipcInvoke } from '../../utils/ipc';
import { FeedItem, FeedType } from '@shared/types';

const TYPE_ICONS: Record<FeedType, string> = {
  article: 'fa-newspaper',
  video: 'fa-play-circle',
  tip: 'fa-lightbulb',
};

const TYPE_COLORS: Record<FeedType, 'info' | 'danger' | 'harvest'> = {
  article: 'info',
  video: 'danger',
  tip: 'harvest',
};

export const TipsFeed: React.FC = () => {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<FeedType | 'all'>('all');

  useEffect(() => {
    ipcInvoke<FeedItem[]>('db:feedItems:getAll').then(setFeedItems);
  }, []);

  const filtered = feedItems.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleBookmark = async (id: string) => {
    await ipcInvoke<void>('db:feedItems:toggleBookmark', id);
    setFeedItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, is_bookmarked: !item.is_bookmarked } : item
      )
    );
  };

  return (
    <div className={styles.feedPage}>
      {/* Filters */}
      <div className={styles.filterBar}>
        <div className={styles.searchBox}>
          <Input
            placeholder="Search tips, articles, videos..."
            icon="magnifying-glass"
            value={search}
            onChange={setSearch}
            size="md"
          />
        </div>
        <div className={styles.typeFilters}>
          <Button
            variant={typeFilter === 'all' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setTypeFilter('all')}
          >
            All
          </Button>
          <Button
            variant={typeFilter === 'article' ? 'primary' : 'ghost'}
            size="sm"
            icon="newspaper"
            onClick={() => setTypeFilter('article')}
          >
            Articles
          </Button>
          <Button
            variant={typeFilter === 'video' ? 'primary' : 'ghost'}
            size="sm"
            icon="play"
            onClick={() => setTypeFilter('video')}
          >
            Videos
          </Button>
          <Button
            variant={typeFilter === 'tip' ? 'primary' : 'ghost'}
            size="sm"
            icon="lightbulb"
            onClick={() => setTypeFilter('tip')}
          >
            Tips
          </Button>
        </div>
      </div>

      {/* Feed */}
      <div className={styles.feedGrid}>
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <Card key={item.id} variant="interactive" padding="md">
              <div className={styles.feedCard}>
                <div className={styles.feedCardHeader}>
                  <Badge variant={TYPE_COLORS[item.type]} size="sm">
                    <i className={`fa-solid ${TYPE_ICONS[item.type]}`} />
                    {item.type}
                  </Badge>
                  <button
                    className={`${styles.bookmarkBtn} ${
                      item.is_bookmarked ? styles.bookmarked : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookmark(item.id);
                    }}
                    aria-label={item.is_bookmarked ? 'Remove bookmark' : 'Bookmark'}
                  >
                    <i
                      className={`fa-${item.is_bookmarked ? 'solid' : 'regular'} fa-bookmark`}
                    />
                  </button>
                </div>

                <h3 className={styles.feedTitle}>{item.title}</h3>
                <p className={styles.feedDescription}>{item.description}</p>

                <div className={styles.feedMeta}>
                  {item.source && (
                    <span className={styles.feedSource}>
                      <i className="fa-solid fa-link" /> {item.source}
                    </span>
                  )}
                  {item.duration_min && (
                    <span>
                      <i className="fa-solid fa-clock" /> {item.duration_min} min
                    </span>
                  )}
                </div>

                {item.tags.length > 0 && (
                  <div className={styles.feedTags}>
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}

                {item.relevant_crops.length > 0 && (
                  <div className={styles.relevantCrops}>
                    <span className={styles.relevantLabel}>Related crops:</span>
                    {item.relevant_crops.map((crop) => (
                      <Badge key={crop} variant="success" size="sm">
                        {crop}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))
        ) : (
          <div className={styles.emptyState}>
            <i className="fa-solid fa-lightbulb" />
            <p>No items found</p>
            <p className={styles.emptySubtext}>
              {search
                ? 'Try a different search term'
                : 'Tips, articles, and videos about gardening will appear here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
