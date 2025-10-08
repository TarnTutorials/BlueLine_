import json
import os
import math

def extract_raw_coordinates(geojson_data):
    """Extracts raw coordinates and associated metadata from GeoJSON data."""
    coordinates_info = []
    for feature in geojson_data['features']:
        if feature['geometry']['type'] == 'MultiPolygon':
            floor_name = feature['properties'].get('floorName', 'Unknown')
            building_id = feature['properties'].get('buildingId', 'Unknown')
            for polygon in feature['geometry']['coordinates']:
                coordinates_info.append({
                    'coordinates': polygon,
                    'floorName': floor_name,
                    'buildingId': building_id
                })
    return coordinates_info

def find_bounding_box(all_coordinates):
    """Finds the overall min and max for x and y across all coordinate sets."""
    min_x = min(coord[0] for polygon_info in all_coordinates for polygon in polygon_info['coordinates'] for coord in polygon)
    min_y = min(coord[1] for polygon_info in all_coordinates for polygon in polygon_info['coordinates'] for coord in polygon)
    max_x = max(coord[0] for polygon_info in all_coordinates for polygon in polygon_info['coordinates'] for coord in polygon)
    max_y = max(coord[1] for polygon_info in all_coordinates for polygon in polygon_info['coordinates'] for coord in polygon)
    return min_x, min_y, max_x, max_y

def normalize_and_flip_coordinates(all_coordinates, min_x, min_y, max_x, max_y, scale=1000):
    """Normalizes the coordinates to a (0, scale) range, applies longitude-latitude correction, and flips them over the x-axis."""
    normalized_coords = []
    range_x = max_x - min_x
    range_y = max_y - min_y

    # Calculate the average latitude to apply longitude correction
    avg_lat = (min_y + max_y) / 2
    cos_lat = math.sin(math.radians(avg_lat))  # Cosine of the average latitude for correction

    for polygon_info in all_coordinates:
        normalized_polygon = [
            [
                # Apply longitude-latitude correction here
                ((coord[0] - min_x) / range_x) * scale * cos_lat,  # Longitude scaled by cos(latitude)
                scale - ((coord[1] - min_y) / range_y) * scale  # Flip over y-axis and scale
            ]
            for polygon in polygon_info['coordinates']
            for coord in polygon
        ]
        normalized_coords.append({
            'coordinates': normalized_polygon,
            'floorName': polygon_info['floorName'],
            'buildingId': polygon_info['buildingId']
        })
    return normalized_coords

def format_coordinates_as_string(coordinates):
    """Formats the list of coordinates as a string of space-separated values."""
    return ' '.join(f"{x},{y}" for x, y in coordinates)

def process_geojson_file(file_path):
    """Processes a single GeoJSON file and outputs the raw coordinates with metadata."""
    with open(file_path, 'r', encoding='utf-8') as file:
        geojson_data = json.load(file)
        raw_coordinates_info = extract_raw_coordinates(geojson_data)
        return raw_coordinates_info

def export_to_json(station_id, station_name, planes_info, output_path):
    """Exports the data to the specified JSON format."""
    output_data = {
        "station_id": station_id,
        "name": station_name,
        "planes": planes_info
    }
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, indent=4)

def main():
    directory = r'data\\gangnam\\naver'  # Change this to your directory
    station_id = 0  # Assuming single station, update if needed
    station_name = "Gangnam"
    
    all_coords_info = []
    
    for filename in os.listdir(directory):
        if filename.endswith(".json"):
            file_path = os.path.join(directory, filename)
            print(f"Processing {filename}...")
            raw_coordinates_info = process_geojson_file(file_path)
            all_coords_info.extend(raw_coordinates_info)
    
    min_x, min_y, max_x, max_y = find_bounding_box(all_coords_info)
    normalized_coords_info = normalize_and_flip_coordinates(all_coords_info, min_x, min_y, max_x, max_y)
    
    planes_info = []
    for i, coords_info in enumerate(normalized_coords_info, start=1):
        formatted_coords = format_coordinates_as_string(coords_info['coordinates'])
        plane_info = {
            "name": f"Gangnam-{i}",
            "level": coords_info['floorName'],
            "coords": formatted_coords
        }
        planes_info.append(plane_info)
    
    output_path = os.path.join(directory, "normalized_output.json")
    export_to_json(station_id, station_name, planes_info, output_path)
    print(f"Exported normalized coordinates to {output_path}")

if __name__ == "__main__":
    main()
