import React, { useEffect, useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './Weather.module.css';
import { Card, Badge } from '../../components/ui';
import { ipcInvoke } from '../../utils/ipc';
import { WeatherData, WeatherForecast } from '@shared/types';

export const Weather: React.FC = () => {
  const [current, setCurrent] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);

  useEffect(() => {
    ipcInvoke<WeatherData | null>('db:weather:getCurrent').then(setCurrent);
    ipcInvoke<WeatherForecast[]>('db:weather:getForecast').then(setForecast);
  }, []);

  const chartData = forecast.map((f) => ({
    date: f.date.slice(5), // MM-DD
    high: f.temp_high,
    low: f.temp_low,
    rain: f.rain_chance,
  }));

  return (
    <div className={styles.weatherPage}>
      {/* Current Weather */}
      <Card variant="elevated" padding="lg">
        <div className={styles.currentWeather}>
          {current ? (
            <>
              <div className={styles.currentMain}>
                <i className={`fa-solid fa-${current.icon || 'cloud-sun'} ${styles.bigIcon}`} />
                <div className={styles.currentInfo}>
                  <span className={styles.tempBig}>
                    {current.temp_current ?? current.temp_high}°C
                  </span>
                  <span className={styles.condition}>{current.condition}</span>
                  <span className={styles.description}>{current.description}</span>
                </div>
              </div>
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-temperature-arrow-up" />
                  <div>
                    <span className={styles.detailValue}>{current.temp_high}°C</span>
                    <span className={styles.detailLabel}>High</span>
                  </div>
                </div>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-temperature-arrow-down" />
                  <div>
                    <span className={styles.detailValue}>{current.temp_low}°C</span>
                    <span className={styles.detailLabel}>Low</span>
                  </div>
                </div>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-droplet" />
                  <div>
                    <span className={styles.detailValue}>{current.humidity}%</span>
                    <span className={styles.detailLabel}>Humidity</span>
                  </div>
                </div>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-wind" />
                  <div>
                    <span className={styles.detailValue}>{current.wind_speed} km/h</span>
                    <span className={styles.detailLabel}>Wind</span>
                  </div>
                </div>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-cloud-rain" />
                  <div>
                    <span className={styles.detailValue}>{current.rain_chance}%</span>
                    <span className={styles.detailLabel}>Rain</span>
                  </div>
                </div>
                <div className={styles.detailItem}>
                  <i className="fa-solid fa-sun" />
                  <div>
                    <span className={styles.detailValue}>{current.uv_index}</span>
                    <span className={styles.detailLabel}>UV Index</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              <i className="fa-solid fa-cloud-question" />
              <p>Weather data unavailable</p>
              <p className={styles.emptySubtext}>
                Mock weather data is seeded in the database. Run the app in
                Electron to see live data.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Charts */}
      <div className={styles.chartsRow}>
        <Card padding="lg">
          <h3 className={styles.chartTitle}>Temperature Trend</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#BF5B21" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#BF5B21" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                <XAxis dataKey="date" fontSize={11} stroke="var(--color-text-tertiary)" />
                <YAxis fontSize={11} stroke="var(--color-text-tertiary)" />
                <Tooltip />
                <Area type="monotone" dataKey="high" stroke="#BF5B21" fill="url(#tempGradient)" />
                <Area type="monotone" dataKey="low" stroke="#42A5F5" fill="rgba(66,165,245,0.1)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className={styles.emptyChart}>No forecast data</div>
          )}
        </Card>

        <Card padding="lg">
          <h3 className={styles.chartTitle}>Rain Chance</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                <XAxis dataKey="date" fontSize={11} stroke="var(--color-text-tertiary)" />
                <YAxis fontSize={11} stroke="var(--color-text-tertiary)" />
                <Tooltip />
                <Bar dataKey="rain" fill="#42A5F5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className={styles.emptyChart}>No forecast data</div>
          )}
        </Card>
      </div>

      {/* Forecast cards */}
      {forecast.length > 0 && (
        <div>
          <h3 className={styles.sectionTitle}>Extended Forecast</h3>
          <div className={styles.forecastGrid}>
            {forecast.map((f, i) => (
              <Card key={i} padding="md">
                <div className={styles.forecastCard}>
                  <span className={styles.forecastDate}>{f.date}</span>
                  <i className={`fa-solid fa-${f.icon || 'cloud'} ${styles.forecastIcon}`} />
                  <span className={styles.forecastTemp}>
                    {f.temp_high}° / {f.temp_low}°
                  </span>
                  <span className={styles.forecastCondition}>{f.condition}</span>
                  {f.rain_chance > 30 && (
                    <Badge variant="info" size="sm">
                      {f.rain_chance}% rain
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Garden Advice */}
      <Card padding="lg">
        <h3 className={styles.sectionTitle}>Garden Weather Advice</h3>
        <div className={styles.adviceList}>
          <div className={styles.adviceItem}>
            <Badge variant="info" dot>Watering</Badge>
            <span>
              {current && current.rain_chance > 40
                ? 'Rain expected — skip manual watering today'
                : 'No rain forecast — water garden this morning (6 AM)'}
            </span>
          </div>
          <div className={styles.adviceItem}>
            <Badge variant="warning" dot>Temperature</Badge>
            <span>
              {current && current.temp_high > 38
                ? 'Extreme heat — provide shade cloth for leafy greens'
                : 'Temperature is within normal range for most vegetables'}
            </span>
          </div>
          <div className={styles.adviceItem}>
            <Badge variant="success" dot>UV Index</Badge>
            <span>
              {current && current.uv_index > 8
                ? 'Very high UV — sunflowers and fruiting veg will love it'
                : 'Moderate UV — good conditions for most crops'}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};
