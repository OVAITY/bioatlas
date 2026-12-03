#!/usr/bin/env python3
"""
Generate CellGemma hero image: a rich glowing cellular mesh on dark background.
Creates an SVG with 400-500 nodes forming a Voronoi-like network.
"""

import random
import math

# Seed for reproducibility
random.seed(42)

WIDTH = 1600
HEIGHT = 900
CENTER_X = WIDTH / 2
CENTER_Y = HEIGHT / 2

def distance_from_center(x, y):
    """Calculate distance from center point."""
    return math.sqrt((x - CENTER_X)**2 + (y - CENTER_Y)**2)

def generate_nodes(count=450):
    """Generate nodes with density increasing towards edges."""
    nodes = []
    max_radius = math.sqrt(CENTER_X**2 + CENTER_Y**2)
    
    for _ in range(count):
        # Bias towards edges: use power function to push more nodes outward
        angle = random.uniform(0, 2 * math.pi)
        # Use squared random to push more nodes towards edges
        radius_factor = random.uniform(0.3, 1.0) ** 0.6
        radius = radius_factor * max_radius
        
        x = CENTER_X + radius * math.cos(angle)
        y = CENTER_Y + radius * math.sin(angle)
        
        # Keep within bounds
        x = max(50, min(WIDTH - 50, x))
        y = max(50, min(HEIGHT - 50, y))
        
        # Node size varies, larger towards edges
        size = 2 + radius_factor * 2.5
        
        # Brightness increases towards edges
        dist_factor = distance_from_center(x, y) / max_radius
        brightness = 0.3 + dist_factor * 0.7
        
        nodes.append({
            'x': x,
            'y': y,
            'size': size,
            'brightness': brightness,
            'dist_factor': dist_factor
        })
    
    return nodes

def find_nearby_nodes(nodes, index, max_distance=150):
    """Find nodes within max_distance of the given node."""
    node = nodes[index]
    nearby = []
    
    for i, other in enumerate(nodes):
        if i == index:
            continue
        
        dist = math.sqrt((node['x'] - other['x'])**2 + (node['y'] - other['y'])**2)
        if dist < max_distance:
            nearby.append((i, dist))
    
    return nearby

def generate_edges(nodes):
    """Generate edges connecting nearby nodes."""
    edges = []
    
    for i, node in enumerate(nodes):
        # Connect to 3-6 nearest neighbors
        nearby = find_nearby_nodes(nodes, i, max_distance=180)
        nearby.sort(key=lambda x: x[1])  # Sort by distance
        
        # Connect to 3-5 nearest, fewer connections near center
        num_connections = 3 if node['dist_factor'] < 0.4 else random.randint(3, 5)
        
        for j, dist in nearby[:num_connections]:
            if i < j:  # Avoid duplicate edges
                # Edge opacity based on distance and position
                opacity = 0.15 + (1 - dist / 180) * 0.25
                # Dimmer near center
                if node['dist_factor'] < 0.5 or nodes[j]['dist_factor'] < 0.5:
                    opacity *= 0.5
                
                edges.append({
                    'x1': node['x'],
                    'y1': node['y'],
                    'x2': nodes[j]['x'],
                    'y2': nodes[j]['y'],
                    'opacity': opacity,
                    'width': 1.0 + random.uniform(0, 0.5)
                })
    
    return edges

def choose_color(brightness, dist_factor):
    """Choose color based on brightness and distance from center."""
    if brightness > 0.7 and random.random() < 0.3:
        return '#22d3ee'  # Cyan for highlights
    elif dist_factor > 0.6:
        return '#60a5fa'  # Lighter blue towards edges
    else:
        return '#3b82f6'  # Standard blue

def generate_svg():
    """Generate the complete SVG."""
    nodes = generate_nodes(450)
    edges = generate_edges(nodes)
    
    svg_parts = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">',
        '  <defs>',
        '    <radialGradient id="bgGradient" cx="50%" cy="50%" r="80%">',
        '      <stop offset="0%" style="stop-color:#1a2638;stop-opacity:1" />',
        '      <stop offset="40%" style="stop-color:#0f1419;stop-opacity:1" />',
        '      <stop offset="100%" style="stop-color:#050709;stop-opacity:1" />',
        '    </radialGradient>',
        '    <radialGradient id="centerFade" cx="50%" cy="50%" r="40%">',
        '      <stop offset="0%" style="stop-color:#000000;stop-opacity:1" />',
        '      <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />',
        '    </radialGradient>',
        '    <filter id="glow">',
        '      <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>',
        '      <feMerge>',
        '        <feMergeNode in="coloredBlur"/>',
        '        <feMergeNode in="SourceGraphic"/>',
        '      </feMerge>',
        '    </filter>',
        '    <filter id="strongGlow">',
        '      <feGaussianBlur stdDeviation="6" result="blur"/>',
        '      <feMerge>',
        '        <feMergeNode in="blur"/>',
        '        <feMergeNode in="SourceGraphic"/>',
        '      </feMerge>',
        '    </filter>',
        '  </defs>',
        '  ',
        '  <!-- Background -->',
        '  <rect width="1600" height="900" fill="url(#bgGradient)"/>',
        '  <ellipse cx="800" cy="450" rx="400" ry="300" fill="url(#centerFade)" opacity="0.6"/>',
        '  ',
        '  <!-- Edges (connections) -->',
        '  <g opacity="0.8" filter="url(#glow)">',
    ]
    
    # Add edges
    for edge in edges:
        svg_parts.append(
            f'    <line x1="{edge["x1"]:.1f}" y1="{edge["y1"]:.1f}" '
            f'x2="{edge["x2"]:.1f}" y2="{edge["y2"]:.1f}" '
            f'stroke="#3b82f6" stroke-width="{edge["width"]:.1f}" '
            f'opacity="{edge["opacity"]:.2f}"/>'
        )
    
    svg_parts.extend([
        '  </g>',
        '  ',
        '  <!-- Nodes -->',
        '  <g filter="url(#glow)">',
    ])
    
    # Add nodes
    for node in nodes:
        color = choose_color(node['brightness'], node['dist_factor'])
        opacity = 0.5 + node['brightness'] * 0.5
        
        # Some nodes get extra glow
        if node['brightness'] > 0.8 and random.random() < 0.15:
            svg_parts.append(
                f'    <circle cx="{node["x"]:.1f}" cy="{node["y"]:.1f}" '
                f'r="{node["size"] * 2:.1f}" fill="{color}" opacity="0.3" '
                f'filter="url(#strongGlow)"/>'
            )
        
        svg_parts.append(
            f'    <circle cx="{node["x"]:.1f}" cy="{node["y"]:.1f}" '
            f'r="{node["size"]:.1f}" fill="{color}" opacity="{opacity:.2f}"/>'
        )
    
    svg_parts.extend([
        '  </g>',
        '  ',
        '  <!-- Title -->',
        '  <g filter="url(#strongGlow)">',
        '    <text x="800" y="440" font-family="system-ui, -apple-system, \'Segoe UI\', Arial, sans-serif" '
        'font-size="110" font-weight="700" text-anchor="middle" letter-spacing="-0.03em">',
        '      <tspan fill="#ffffff">Cell</tspan><tspan fill="#4f8cff">Gemma</tspan>',
        '    </text>',
        '  </g>',
        '</svg>',
    ])
    
    return '\n'.join(svg_parts)

if __name__ == '__main__':
    svg_content = generate_svg()
    output_path = '../public/assets/cellgemma-hero.svg'
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    
    print(f"Generated {output_path}")
    print(f"Size: {len(svg_content)} bytes ({len(svg_content)/1024:.1f} KB)")
