import React, { useState, useEffect, useRef } from 'react';
import styles from './CCTVMonitor.module.css';
import { Card, Badge, Button } from '../../components/ui';

// Mock CCTV feed - generates a simulated garden video feed
const MOCK_OVERLAYS = [
  { label: 'Zone A - Tomatoes thriving', x: 30, y: 20 },
  { label: 'Zone B - Needs watering', x: 60, y: 45 },
  { label: 'Zone C - Spinach ready', x: 25, y: 65 },
  { label: 'Motion detected', x: 70, y: 30 },
];

export const CCTVMonitor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLive, setIsLive] = useState(true);
  const animeFrameRef = useRef<number>(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Garden background
      ctx.fillStyle = '#2a5a2a';
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Simulated garden zones
      const zones = [
        { x: 20, y: 20, w: 200, h: 100, color: 'rgba(76,175,80,0.3)', label: 'Zone A' },
        { x: 20, y: 140, w: 120, h: 160, color: 'rgba(255,152,0,0.3)', label: 'Zone B' },
        { x: 160, y: 140, w: 120, h: 160, color: 'rgba(139,195,74,0.3)', label: 'Zone C' },
        { x: 300, y: 20, w: 120, h: 280, color: 'rgba(161,136,127,0.3)', label: 'Zone D' },
      ];

      zones.forEach((zone) => {
        ctx.fillStyle = zone.color;
        ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.font = '10px Inter';
        ctx.fillText(zone.label, zone.x + 5, zone.y + 14);
      });

      // Simulate plant dots
      const time = Date.now() / 1000;
      for (let i = 0; i < 20; i++) {
        const px = 40 + (i % 5) * 60 + Math.sin(time + i) * 2;
        const py = 60 + Math.floor(i / 5) * 70 + Math.cos(time + i) * 2;
        ctx.fillStyle = `rgba(76, 175, 80, ${0.4 + Math.sin(time + i) * 0.2})`;
        ctx.beginPath();
        ctx.arc(px, py, 8 + Math.sin(time + i * 0.5) * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Noise / scan lines for realism
      for (let y = 0; y < h; y += 3) {
        ctx.fillStyle = `rgba(0,0,0,${0.03 + Math.random() * 0.02})`;
        ctx.fillRect(0, y, w, 1);
      }

      // Timestamp overlay
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, h - 28, w, 28);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px JetBrains Mono';
      ctx.fillText(`CAM-01 | ${new Date().toLocaleTimeString()}`, 8, h - 10);
      ctx.fillText(isLive ? '● REC' : '■ PAUSED', w - 80, h - 10);

      animeFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animeFrameRef.current);
  }, [isLive]);

  return (
    <div className={styles.cctvPage}>
      <div className={styles.mainFeed}>
        <Card padding="none">
          <div className={styles.feedContainer}>
            <canvas
              ref={canvasRef}
              width={640}
              height={360}
              className={styles.canvas}
            />
            <div className={styles.feedControls}>
              <Badge variant={isLive ? 'success' : 'default'} dot>
                {isLive ? 'LIVE' : 'PAUSED'}
              </Badge>
              <div className={styles.controlButtons}>
                <Button
                  variant={isLive ? 'danger' : 'success'}
                  size="sm"
                  icon={isLive ? 'pause' : 'play'}
                  onClick={() => setIsLive(!isLive)}
                >
                  {isLive ? 'Pause' : 'Resume'}
                </Button>
                <Button variant="ghost" size="sm" icon="expand">
                  Fullscreen
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.sideInfo}>
        <Card padding="md">
          <h3 className={styles.sectionTitle}>Camera Info</h3>
          <div className={styles.infoGrid}>
            <span className={styles.infoLabel}>Camera</span>
            <span>Garden Cam 01</span>
            <span className={styles.infoLabel}>Resolution</span>
            <span>640×360 (Mock)</span>
            <span className={styles.infoLabel}>Frame Rate</span>
            <span>~60 FPS</span>
            <span className={styles.infoLabel}>Status</span>
            <Badge variant="success" size="sm">Online</Badge>
          </div>
        </Card>

        <Card padding="md">
          <h3 className={styles.sectionTitle}>Detections</h3>
          <div className={styles.detectionsList}>
            {MOCK_OVERLAYS.map((overlay, i) => (
              <div key={i} className={styles.detectionItem}>
                <i className="fa-solid fa-circle-dot" />
                <span>{overlay.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="md">
          <h3 className={styles.sectionTitle}>Note</h3>
          <p className={styles.noteText}>
            This is a mock CCTV feed showing a simulated garden view. In a real
            setup, this would connect to an IP camera or Raspberry Pi camera
            module via RTSP stream.
          </p>
        </Card>
      </div>
    </div>
  );
};
