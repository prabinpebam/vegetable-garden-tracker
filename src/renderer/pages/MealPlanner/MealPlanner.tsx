import React, { useEffect, useState } from 'react';
import styles from './MealPlanner.module.css';
import { Card, Badge, Button, Select } from '../../components/ui';
import { ipcInvoke } from '../../utils/ipc';
import { Recipe, MealPlan, MealType } from '@shared/types';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

const MEAL_ICONS: Record<MealType, string> = {
  breakfast: 'fa-mug-hot',
  lunch: 'fa-bowl-food',
  dinner: 'fa-utensils',
  snack: 'fa-cookie',
};

export const MealPlanner: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filterType, setFilterType] = useState('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    ipcInvoke<Recipe[]>('db:recipes:getAll').then(setRecipes);
  }, []);

  const filteredRecipes = filterType === 'all'
    ? recipes
    : recipes.filter((r) => r.meal_type === filterType);

  return (
    <div className={styles.mealPage}>
      {/* Weekly Planner */}
      <section>
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-calendar-week" />
          This Week's Plan
        </h2>
        <div className={styles.weekGrid}>
          {DAYS_OF_WEEK.map((day, di) => (
            <Card key={day} padding="sm">
              <div className={styles.dayCard}>
                <h4 className={styles.dayName}>{day}</h4>
                <div className={styles.mealSlots}>
                  {MEAL_TYPES.map((type) => (
                    <div key={type} className={styles.mealSlot}>
                      <i className={`fa-solid ${MEAL_ICONS[type]} ${styles.mealIcon}`} />
                      <span className={styles.mealTypeLabel}>{type}</span>
                      <Button variant="ghost" size="sm" icon="plus">
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recipe Library */}
      <section>
        <div className={styles.recipeHeader}>
          <h2 className={styles.sectionTitle}>
            <i className="fa-solid fa-book-open" />
            Recipe Library
          </h2>
          <Select
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'breakfast', label: 'Breakfast' },
              { value: 'lunch', label: 'Lunch' },
              { value: 'dinner', label: 'Dinner' },
              { value: 'snack', label: 'Snack' },
            ]}
            value={filterType}
            onChange={setFilterType}
            size="sm"
          />
        </div>
        <div className={styles.recipeGrid}>
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <Card
                key={recipe.id}
                variant="interactive"
                padding="md"
                onClick={() => setSelectedRecipe(recipe)}
              >
                <div className={styles.recipeCard}>
                  <div className={styles.recipeCardHeader}>
                    <div>
                      <span className={styles.recipeName}>{recipe.name}</span>
                      <span className={styles.recipeTelugu}>{recipe.telugu_name}</span>
                    </div>
                    <Badge variant="default" size="sm">
                      {recipe.meal_type}
                    </Badge>
                  </div>
                  <div className={styles.recipeMeta}>
                    <span>
                      <i className="fa-solid fa-clock" /> {recipe.prep_time_min + recipe.cook_time_min}min
                    </span>
                    <span>
                      <i className="fa-solid fa-user-group" /> {recipe.servings}
                    </span>
                    <span>
                      <i className="fa-solid fa-seedling" /> {recipe.garden_ingredients.length} from garden
                    </span>
                  </div>
                  {recipe.tags.length > 0 && (
                    <div className={styles.recipeTags}>
                      {recipe.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="success" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))
          ) : (
            <div className={styles.emptyState}>
              <i className="fa-solid fa-utensils" />
              <p>No recipes found</p>
              <p className={styles.emptySubtext}>
                Recipes featuring garden vegetables will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Recipe Detail */}
      {selectedRecipe && (
        <section>
          <Card padding="lg">
            <div className={styles.recipeDetail}>
              <div className={styles.recipeDetailHeader}>
                <div>
                  <h3 className={styles.recipeDetailName}>{selectedRecipe.name}</h3>
                  <span className={styles.recipeTelugu}>{selectedRecipe.telugu_name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedRecipe(null)}>
                  Close
                </Button>
              </div>
              <div className={styles.recipeDetailMeta}>
                <Badge variant="default">{selectedRecipe.cuisine}</Badge>
                <span><i className="fa-solid fa-clock" /> Prep: {selectedRecipe.prep_time_min}min</span>
                <span><i className="fa-solid fa-fire-burner" /> Cook: {selectedRecipe.cook_time_min}min</span>
                <span><i className="fa-solid fa-user-group" /> Serves {selectedRecipe.servings}</span>
              </div>
              <div className={styles.recipeColumns}>
                <div className={styles.ingredientsList}>
                  <h4>Ingredients</h4>
                  <ul>
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <li key={i} className={ing.from_garden ? styles.gardenIngredient : ''}>
                        {ing.from_garden && <i className="fa-solid fa-seedling" />}
                        {ing.quantity} {ing.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={styles.instructionsList}>
                  <h4>Instructions</h4>
                  <ol>
                    {selectedRecipe.instructions.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}
    </div>
  );
};
