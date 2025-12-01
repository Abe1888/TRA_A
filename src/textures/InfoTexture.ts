import * as THREE from 'three';
import type { InfoDisplayData } from './types';

/**
 * Create a canvas-based texture for the InfoDisplay component
 * Matches the original HTML/CSS intro-section design 100%
 * - Light background with blur effect
 * - Dark navy text (#1d2635)
 * - Crimson red accents (#be202e)
 * - Chrome gray secondary text (#6c6c6c)
 * 
 * @param data - Content data to render
 * @returns THREE.CanvasTexture
 */
export function createInfoTexture(data?: InfoDisplayData): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d')!;
  
  // Enable high-quality text rendering
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  
  // FULLY TRANSPARENT BACKGROUND - no background at all
  // This allows the 3D scene to show through
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Layout configuration
  const leftMargin = 80;
  const contentWidth = canvas.width - leftMargin * 2;
  let yPos = 100; // Start position with proper top padding
  
  // === BADGE (Icon + Text) ===
  if (data?.badge) {
    // Icon wrapper (rotated diamond border)
    const iconSize = 70;
    const iconX = leftMargin + iconSize / 2;
    const iconY = yPos + iconSize / 2;
    
    ctx.save();
    ctx.translate(iconX, iconY);
    ctx.rotate(Math.PI / 4); // 45 degrees
    
    // Diamond border (crimson red)
    ctx.strokeStyle = '#be202e';
    ctx.lineWidth = 3;
    ctx.strokeRect(-iconSize / 2, -iconSize / 2, iconSize, iconSize);
    
    // Radio icon (simplified circles)
    ctx.restore();
    ctx.save();
    ctx.translate(iconX, iconY);
    
    // Draw radio waves icon
    ctx.strokeStyle = '#be202e';
    ctx.lineWidth = 2.5;
    
    // Center dot
    ctx.fillStyle = '#be202e';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Inner wave
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    
    // Outer wave
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.restore();
    
    // Badge text (chrome gray, uppercase, letter-spaced)
    ctx.fillStyle = '#6c6c6c';
    ctx.font = '600 28px Inter, sans-serif';
    ctx.textAlign = 'left';
    
    // Manual letter spacing
    const text = data.badge;
    const letterSpacing = 12;
    let xPos = leftMargin + iconSize + 25;
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], xPos, yPos + 45);
      xPos += ctx.measureText(text[i]).width + letterSpacing;
    }
    
    yPos += 250; // Large spacing after badge to prevent overlap with heading
  }
  
  // === HEADING (Large dark navy text) ===
  if (data?.heading) {
    ctx.fillStyle = '#1d2635'; // Dark navy (brand-dark)
    ctx.font = 'bold 180px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(data.heading, leftMargin, yPos);
    yPos += 200; // Spacing after heading
  }
  
  // === SUBHEADING (Large crimson red text) ===
  if (data?.subheading) {
    ctx.fillStyle = '#be202e'; // Brand crimson red
    ctx.font = 'bold 130px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(data.subheading, leftMargin, yPos);
    yPos += 180; // Spacing after subheading
  }
  
  // === DIVIDER LINE ===
  ctx.fillStyle = '#be202e';
  ctx.fillRect(leftMargin, yPos, 280, 6);
  yPos += 70;
  
  // === DESCRIPTION BOX (with left border and blur background) ===
  if (data?.description || data?.secondaryDescription) {
    const boxX = leftMargin;
    const boxY = yPos;
    const boxWidth = contentWidth;
    const boxHeight = 260;
    const boxPadding = 45;
    
    // Background with blur effect
    // Semi-transparent dark background
    ctx.fillStyle = 'rgba(29, 38, 53, 0.08)';
    ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
    
    // Left border (crimson red, 6px)
    ctx.fillStyle = '#be202e';
    ctx.fillRect(boxX, boxY, 6, boxHeight);
    
    let descYPos = boxY + boxPadding + 35;
    
    // Main description (dark navy text)
    if (data?.description) {
      ctx.font = '500 40px Inter, sans-serif';
      ctx.textAlign = 'left';
      
      // Split by accent text
      const parts = data.description.split('±1% static accuracy');
      
      // First part (dark navy)
      ctx.fillStyle = '#1d2635';
      ctx.fillText(parts[0], boxX + boxPadding + 15, descYPos);
      
      // Accent part (crimson red, bold)
      const firstPartWidth = ctx.measureText(parts[0]).width;
      ctx.fillStyle = '#be202e';
      ctx.font = 'bold 40px Inter, sans-serif';
      ctx.fillText('±1% static accuracy', boxX + boxPadding + 15 + firstPartWidth, descYPos);
      
      // Last part (dark navy)
      const accentWidth = ctx.measureText('±1% static accuracy').width;
      ctx.fillStyle = '#1d2635';
      ctx.font = '500 40px Inter, sans-serif';
      ctx.fillText(parts[1] || '', boxX + boxPadding + 15 + firstPartWidth + accentWidth, descYPos);
      
      descYPos += 65;
    }
    
    // Secondary description (chrome gray)
    if (data?.secondaryDescription) {
      ctx.fillStyle = '#6c6c6c';
      ctx.font = '36px Inter, sans-serif';
      ctx.textAlign = 'left';
      
      // Word wrap
      const maxWidth = boxWidth - boxPadding * 2 - 15;
      const words = data.secondaryDescription.split(' ');
      let line = '';
      
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth && i > 0) {
          ctx.fillText(line, boxX + boxPadding + 15, descYPos);
          line = words[i] + ' ';
          descYPos += 48;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, boxX + boxPadding + 15, descYPos);
    }
    
    yPos += boxHeight + 50;
  }
  
  // === STATS (Three boxes with borders) ===
  if (data?.stats && data.stats.length > 0) {
    const statWidth = 340;
    const statHeight = 130;
    const statGap = 35;
    let xPos = leftMargin;
    
    data.stats.forEach((stat) => {
      // Stat border (chrome gray, 2px)
      ctx.strokeStyle = '#6c6c6c';
      ctx.lineWidth = 2;
      ctx.strokeRect(xPos, yPos, statWidth, statHeight);
      
      // Stat label (uppercase, chrome gray)
      ctx.fillStyle = '#6c6c6c';
      ctx.font = '26px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(stat.label.toUpperCase(), xPos + statWidth / 2, yPos + 45);
      
      // Stat value (bold, dark navy)
      ctx.fillStyle = '#1d2635';
      ctx.font = 'bold 50px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(stat.value, xPos + statWidth / 2, yPos + 100);
      
      xPos += statWidth + statGap;
    });
  }
  
  // Create texture
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.colorSpace = THREE.SRGBColorSpace; // Correct color rendering
  
  return texture;
}

/**
 * Create a simple placeholder texture
 * Used when no data is provided
 */
export function createPlaceholderInfoTexture(): THREE.CanvasTexture {
  return createInfoTexture({
    badge: 'TRANSLINK SOLUTIONS',
    heading: 'REAL-TIME',
    subheading: 'FUEL MONITORING',
    description: 'High-precision fuel level monitoring with ±1% static accuracy.',
    secondaryDescription: 'Real-time tracking, theft detection, and seamless fleet integration for comprehensive fuel management.',
    stats: [
      { label: 'Accuracy', value: '±1%' },
      { label: 'Resolution', value: '<0.5mm' },
      { label: 'Rating', value: 'IP67' }
    ]
  });
}
