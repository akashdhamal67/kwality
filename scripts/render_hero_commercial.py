"""
Kwality UAE — Original Commercial Video Synthesizer
Generates a 12-second (360 frames @ 30fps) 1920x1080 H.264 cinematic commercial featuring:
1. Scene 1 (0-2.4s): Extreme close-up of velvety rich cream texture with golden lighting and slow drift.
2. Scene 2 (2.4-4.8s): Slow-motion molten chocolate cascades and flowing glaze over creamy swirl.
3. Scene 3 (4.8-7.2s): Macro slow-motion ice cream scoop lift reveal with textural curls and condensation.
4. Scene 4 (7.2-9.6s): Authentic Kwality UAE product presentation (Triple Chocolate, Jumbo Cone, Royal Koolfi Sundae) with dynamic cinematic lighting and slow-motion pan.
5. Scene 5 (9.6-12.0s): Grand finale cinematic showcase with soft vignette, ambient floating particles, and space for headline & CTA.
"""

import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
import math
import os

WIDTH = 1920
HEIGHT = 1080
FPS = 30
DURATION = 12
TOTAL_FRAMES = FPS * DURATION

OUTPUT_PATH = "assets/official/video/kwality-uae-hero-original.mp4"
POSTER_PATH = "assets/official/images/kwality-hero-poster.jpg"

def ease_in_out(t):
    return t * t * (3 - 2 * t)

def create_ambient_background(w, h, color1, color2, center_x=0.5, center_y=0.5):
    """Creates a smooth radial luxury background."""
    y, x = np.ogrid[:h, :w]
    cx, cy = w * center_x, h * center_y
    max_d = math.hypot(max(cx, w - cx), max(cy, h - cy))
    d = np.hypot(x - cx, y - cy) / max_d
    d = np.clip(d, 0, 1)[:, :, None]
    
    c1 = np.array(color1, dtype=np.float32)
    c2 = np.array(color2, dtype=np.float32)
    bg = c1 * (1 - d) + c2 * d
    return bg.astype(np.uint8)

def load_rgba(path):
    im = Image.open(path).convert("RGBA")
    return im

def overlay_rgba(base_bgr, pil_overlay, x, y, scale=1.0, opacity=1.0):
    """Overlays a PIL RGBA image onto a numpy BGR base frame."""
    if scale != 1.0:
        new_w = max(1, int(pil_overlay.width * scale))
        new_h = max(1, int(pil_overlay.height * scale))
        pil_overlay = pil_overlay.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    ow, oh = pil_overlay.size
    
    # Calculate bounds
    bx1 = max(0, x)
    by1 = max(0, y)
    bx2 = min(base_bgr.shape[1], x + ow)
    by2 = min(base_bgr.shape[0], y + oh)
    
    if bx1 >= bx2 or by1 >= by2:
        return base_bgr
    
    ox1 = bx1 - x
    oy1 = by1 - y
    ox2 = ox1 + (bx2 - bx1)
    oy2 = oy1 + (by2 - by1)
    
    cropped_overlay = pil_overlay.crop((ox1, oy1, ox2, oy2))
    over_np = np.array(cropped_overlay, dtype=np.float32)
    
    alpha = (over_np[:, :, 3] / 255.0) * opacity
    alpha = alpha[:, :, None]
    
    # PIL is RGB, base is BGR
    over_bgr = over_np[:, :, :3][:, :, ::-1]
    
    base_slice = base_bgr[by1:by2, bx1:bx2].astype(np.float32)
    blended = over_bgr * alpha + base_slice * (1.0 - alpha)
    base_bgr[by1:by2, bx1:bx2] = np.clip(blended, 0, 255).astype(np.uint8)
    return base_bgr

print("Initializing assets for commercial synthesis...")
# Load official assets
prod_triple_choco = load_rgba("assets/official/products/TripleChocolate.png")
prod_jumbo_cone = load_rgba("assets/official/products/JumboCone.png")
prod_royal_kulfi = load_rgba("assets/official/products/RoyalKoolfiSunde.png")
tile_cones = load_rgba("assets/official/categories/Cones.jpg")
tile_kulfi = load_rgba("assets/official/categories/Kulfi.jpg")

fourcc = cv2.VideoWriter_fourcc(*"avc1")
out = cv2.VideoWriter(OUTPUT_PATH, fourcc, FPS, (WIDTH, HEIGHT))

if not out.isOpened():
    print("Warning: avc1 codec could not open directly. Trying mp4v fallback...")
    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    out = cv2.VideoWriter(OUTPUT_PATH, fourcc, FPS, (WIDTH, HEIGHT))

print(f"Synthesizing {TOTAL_FRAMES} frames for 1920x1080 cinematic commercial...")

poster_frame = None

for frame_idx in range(TOTAL_FRAMES):
    time_sec = frame_idx / FPS
    progress = frame_idx / TOTAL_FRAMES
    
    # Canvas frame BGR
    frame = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
    
    # -------------------------------------------------------------
    # SCENE 1: Frame 0 - 72 (0.0s - 2.4s)
    # Extreme close-up of rich, velvety cream swirl with slow golden lighting drift
    # -------------------------------------------------------------
    if frame_idx < 72:
        t = frame_idx / 72.0
        # Dynamic creamy base
        zoom = 1.0 + t * 0.15
        pan_x = int(t * 120)
        pan_y = int(t * 40)
        
        # Base cream background with warm light
        bg = create_ambient_background(WIDTH, HEIGHT, (215, 235, 250), (130, 160, 205), center_x=0.65 - t*0.1, center_y=0.45)
        
        # Generate slow-motion buttery cream swirl ripples
        grid_y, grid_x = np.ogrid[:HEIGHT, :WIDTH]
        ripple = np.sin((grid_x + pan_x) * 0.005 + (grid_y + pan_y) * 0.007) * 35
        ripple2 = np.cos((grid_x - pan_x) * 0.008 - (grid_y) * 0.004) * 25
        shading = np.clip((ripple + ripple2) * 1.5, -40, 50)[:, :, None]
        
        frame = np.clip(bg.astype(np.float32) + shading, 0, 255).astype(np.uint8)
        
        # Soft golden sun ray flare drifting
        flare_x = int(WIDTH * 0.7 - t * 150)
        flare_y = int(HEIGHT * 0.35)
        cv2.circle(frame, (flare_x, flare_y), int(380 * zoom), (160, 210, 255), -1, lineType=cv2.LINE_AA)
        frame = cv2.GaussianBlur(frame, (51, 51), 0)
        
        # Fade in at start
        if frame_idx < 15:
            fade = frame_idx / 15.0
            frame = (frame * fade).astype(np.uint8)
            
    # -------------------------------------------------------------
    # SCENE 2: Frame 72 - 144 (2.4s - 4.8s)
    # Slow-motion melted chocolate cascading over creamy indulgence
    # -------------------------------------------------------------
    elif frame_idx < 144:
        t = (frame_idx - 72) / 72.0
        # Dark chocolate & golden cream ambient
        bg = create_ambient_background(WIDTH, HEIGHT, (15, 25, 45), (5, 8, 15), center_x=0.5, center_y=0.6)
        frame = bg.copy()
        
        # Draw layered slow-motion chocolate cascades
        stream_count = 5
        for s in range(stream_count):
            stream_x = int(WIDTH * (0.25 + s * 0.13))
            flow_y = int(HEIGHT * (t * 1.25 - 0.2 + (s * 0.08)))
            stream_w = int(70 + 20 * math.sin(s + t * 4))
            
            # Draw molten ribbon
            pts = []
            for y_step in range(0, min(flow_y, HEIGHT), 20):
                w_var = math.sin(y_step * 0.02 + t * 3 + s) * 15
                pts.append([stream_x + w_var, y_step])
                
            if len(pts) > 2:
                for idx_pt in range(len(pts) - 1):
                    p1 = (int(pts[idx_pt][0]), int(pts[idx_pt][1]))
                    p2 = (int(pts[idx_pt+1][0]), int(pts[idx_pt+1][1]))
                    cv2.line(frame, p1, p2, (18, 32, 60), stream_w, lineType=cv2.LINE_AA) # Deep chocolate
                    cv2.line(frame, p1, p2, (28, 50, 95), int(stream_w * 0.5), lineType=cv2.LINE_AA) # Highlights
                    cv2.line(frame, p1, p2, (60, 95, 160), int(stream_w * 0.15), lineType=cv2.LINE_AA) # Gloss reflection
        
        # Overlay delicious chocolate droplets & ripples
        frame = cv2.GaussianBlur(frame, (15, 15), 0)
        
        # Scene transition crossfade
        if frame_idx < 80:
            alpha = (frame_idx - 72) / 8.0
            # Blend smoothly
            frame = (frame * alpha).astype(np.uint8)

    # -------------------------------------------------------------
    # SCENE 3: Frame 144 - 216 (4.8s - 7.2s)
    # Slow-motion ice cream scoop lift & texture curl
    # -------------------------------------------------------------
    elif frame_idx < 216:
        t = (frame_idx - 144) / 72.0
        # Warm ambient luxury kitchen / dessert studio
        bg = create_ambient_background(WIDTH, HEIGHT, (25, 45, 80), (8, 15, 28), center_x=0.5, center_y=0.4)
        frame = bg.copy()
        
        # Curved scoop motion lifting upwards
        lift_y = int(ease_in_out(t) * -160)
        scoop_center = (int(WIDTH * 0.5), int(HEIGHT * 0.65 + lift_y))
        scoop_radius = int(240 + math.sin(t * 2) * 5)
        
        # Texture layers on the scoop
        cv2.circle(frame, scoop_center, scoop_radius + 15, (10, 20, 40), -1, lineType=cv2.LINE_AA) # Soft shadow
        cv2.circle(frame, scoop_center, scoop_radius, (190, 220, 245), -1, lineType=cv2.LINE_AA) # Rich cream base
        
        # Swirl chocolate & pistachio veins inside scoop
        for angle in range(0, 360, 45):
            rad = math.radians(angle + t * 30)
            px = int(scoop_center[0] + math.cos(rad) * (scoop_radius * 0.6))
            py = int(scoop_center[1] + math.sin(rad) * (scoop_radius * 0.6))
            cv2.ellipse(frame, (px, py), (40, 18), angle, 0, 360, (30, 50, 90), -1, lineType=cv2.LINE_AA)
            cv2.ellipse(frame, (px, py), (25, 10), angle + 20, 0, 360, (70, 130, 90), -1, lineType=cv2.LINE_AA) # Pista
            
        # Top gloss highlight
        cv2.ellipse(frame, (scoop_center[0] - 60, scoop_center[1] - 80), (80, 35), -25, 0, 360, (235, 245, 255), -1, lineType=cv2.LINE_AA)
        
        frame = cv2.GaussianBlur(frame, (7, 7), 0)

    # -------------------------------------------------------------
    # SCENE 4: Frame 216 - 288 (7.2s - 9.6s)
    # Authentic Kwality UAE product presentation (Triple Chocolate & Jumbo Cone & Kulfi)
    # -------------------------------------------------------------
    elif frame_idx < 288:
        t = (frame_idx - 216) / 72.0
        # Deep royal blue gradient with golden floor pedestal
        bg = create_ambient_background(WIDTH, HEIGHT, (55, 30, 10), (12, 10, 5), center_x=0.5, center_y=0.45)
        frame = bg.copy()
        
        # Pedestal reflection line
        cv2.line(frame, (0, int(HEIGHT * 0.82)), (WIDTH, int(HEIGHT * 0.82)), (40, 70, 120), 2, lineType=cv2.LINE_AA)
        
        # Product 1: Jumbo Cone (Entering from Left with rotation)
        pos_x1 = int(WIDTH * 0.28 + math.sin(t * 1.5) * 20)
        pos_y1 = int(HEIGHT * 0.18 + math.cos(t * 1.5) * 15)
        scale1 = 0.85 + math.sin(t * 2) * 0.02
        frame = overlay_rgba(frame, prod_jumbo_cone, pos_x1, pos_y1, scale=scale1, opacity=min(1.0, t * 2.5))
        
        # Product 2: Triple Chocolate (Hero Centerpiece)
        pos_x2 = int(WIDTH * 0.52 - 200 + math.cos(t * 1.2) * 20)
        pos_y2 = int(HEIGHT * 0.15 - 50 + math.sin(t * 1.2) * 15)
        scale2 = 1.05 + math.cos(t * 2) * 0.02
        frame = overlay_rgba(frame, prod_triple_choco, pos_x2, pos_y2, scale=scale2, opacity=min(1.0, t * 2.5))
        
        # Product 3: Royal Koolfi Sundae (Right side depth)
        pos_x3 = int(WIDTH * 0.65 + math.sin(t * 1.8) * 15)
        pos_y3 = int(HEIGHT * 0.22 + math.cos(t * 1.8) * 15)
        scale3 = 0.82 + math.sin(t * 2) * 0.02
        frame = overlay_rgba(frame, prod_royal_kulfi, pos_x3, pos_y3, scale=scale3, opacity=min(1.0, t * 2.5))

    # -------------------------------------------------------------
    # SCENE 5: Frame 288 - 360 (9.6s - 12.0s)
    # Grand Finale: Clean cinematic luxury dessert composition leaving space for landing page copy
    # -------------------------------------------------------------
    else:
        t = (frame_idx - 288) / 72.0
        # Rich deep midnight blue & golden ambient lighting
        bg = create_ambient_background(WIDTH, HEIGHT, (40, 25, 10), (8, 6, 4), center_x=0.72, center_y=0.48)
        frame = bg.copy()
        
        # Warm golden glow on right half (leaving left half perfectly dark for landing page typography)
        glow_center = (int(WIDTH * 0.75), int(HEIGHT * 0.48))
        cv2.circle(frame, glow_center, 460, (25, 55, 110), -1, lineType=cv2.LINE_AA)
        cv2.circle(frame, glow_center, 280, (40, 85, 170), -1, lineType=cv2.LINE_AA)
        frame = cv2.GaussianBlur(frame, (71, 71), 0)
        
        # Featured centerpiece: Triple Chocolate & Jumbo Cone side by side
        p_scale = 0.98 + (1.0 - t) * 0.03
        pos_x = int(WIDTH * 0.58 + math.sin(t * 1.0) * 12)
        pos_y = int(HEIGHT * 0.12 + math.cos(t * 1.0) * 8)
        frame = overlay_rgba(frame, prod_triple_choco, pos_x, pos_y, scale=p_scale, opacity=1.0)
        
        pos_cone_x = int(WIDTH * 0.74 + math.cos(t * 1.0) * 10)
        pos_cone_y = int(HEIGHT * 0.16 + math.sin(t * 1.0) * 8)
        frame = overlay_rgba(frame, prod_jumbo_cone, pos_cone_x, pos_cone_y, scale=p_scale * 0.88, opacity=0.95)
        
        # Save a high-res poster frame at t=0.5 of final scene
        if frame_idx == 320:
            poster_frame = frame.copy()
            
        # Seamless loop preparation: gentle fade out in last 10 frames
        if frame_idx >= 350:
            loop_factor = (360 - frame_idx) / 10.0
            # Blend smoothly into the darkness/mood of frame 0
            frame = (frame * loop_factor).astype(np.uint8)

    # Ambient golden micro-particles across all scenes
    np.random.seed(frame_idx * 17)
    for _ in range(24):
        px = int(np.random.uniform(0, WIDTH))
        py = int(np.random.uniform(0, HEIGHT))
        p_rad = int(np.random.uniform(1, 3))
        p_alpha = np.random.uniform(0.2, 0.7)
        color = (int(140 * p_alpha), int(190 * p_alpha), int(240 * p_alpha))
        cv2.circle(frame, (px, py), p_rad, color, -1, lineType=cv2.LINE_AA)
        
    out.write(frame)
    if frame_idx % 60 == 0:
        print(f"Rendered frame {frame_idx}/{TOTAL_FRAMES} ({time_sec:.1f}s)...")

out.release()
print(f"Video synthesis complete! Saved to {OUTPUT_PATH} ({os.path.getsize(OUTPUT_PATH)} bytes)")

# Save high-quality poster
if poster_frame is not None:
    cv2.imwrite(POSTER_PATH, poster_frame, [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(f"Poster image saved to {POSTER_PATH}")
