import os

import requests
from dotenv import load_dotenv
from langchain_core.tools import tool

load_dotenv()

GEOCODING_URL = "https://api.openweathermap.org/geo/1.0/direct"
WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"

PAKISTAN_CITIES = {
    "lahore",
    "islamabad",
    "karachi",
    "peshawar",
    "quetta",
    "multan",
    "faisalabad",
    "rawalpindi",
}


@tool
def get_weather(city: str) -> str:
    """
    Get the current weather for a real-world city using OpenWeather.

    Use this tool for:
    - current weather
    - current temperature
    - feels-like temperature
    - humidity
    - wind
    - weather conditions

    Do not use this tool for fictional places, imaginary locations,
    countries, planets, characters, or places that are not real cities.
    """

    api_key = os.getenv("OPENWEATHER_API_KEY")

    if not api_key:
        return "Weather tool error: OPENWEATHER_API_KEY is not configured."

    city = city.strip()

    if not city:
        return "Weather tool error: City name cannot be empty."

    try:
        # ---------------------------------------------------------
        # 1. Resolve the requested city using OpenWeather Geocoding
        # ---------------------------------------------------------
        geocoding_params = {
            "q": f"{city},PK" if city.lower() in PAKISTAN_CITIES else city,
            "limit": 5,
            "appid": api_key,
        }

        geo_response = requests.get(
            GEOCODING_URL,
            params=geocoding_params,
            timeout=10,
        )

        if geo_response.status_code == 401:
            return (
                "Weather tool error: OpenWeather API key is invalid "
                "or not activated."
            )

        geo_response.raise_for_status()

        locations = geo_response.json()

        if not locations:
            return (
                f"Weather tool error: Could not resolve '{city}' "
                "to a real-world location."
            )

        # ---------------------------------------------------------
        # 2. Select the best city-level result
        # ---------------------------------------------------------
        city_result = None

        for location in locations:
            if location.get("name", "").lower() == city.lower():
                city_result = location
                break

        if city_result is None:
            city_result = locations[0]

        location_name = city_result.get("name")
        country = city_result.get("country")
        state = city_result.get("state")
        latitude = city_result.get("lat")
        longitude = city_result.get("lon")

        if not location_name or latitude is None or longitude is None:
            return (
                f"Weather tool error: OpenWeather returned an "
                f"invalid location result for '{city}'."
            )

        # ---------------------------------------------------------
        # 3. Request weather using exact coordinates
        # ---------------------------------------------------------
        weather_params = {
            "lat": latitude,
            "lon": longitude,
            "appid": api_key,
            "units": "metric",
            "lang": "en",
        }

        weather_response = requests.get(
            WEATHER_URL,
            params=weather_params,
            timeout=10,
        )

        if weather_response.status_code == 401:
            return (
                "Weather tool error: OpenWeather API key is invalid "
                "or not activated."
            )

        weather_response.raise_for_status()

        data = weather_response.json()

        # ---------------------------------------------------------
        # 4. Extract weather information
        # ---------------------------------------------------------
        temperature = data["main"]["temp"]
        feels_like = data["main"]["feels_like"]
        humidity = data["main"]["humidity"]
        pressure = data["main"]["pressure"]

        weather_description = data["weather"][0]["description"]

        wind_speed = data.get("wind", {}).get("speed")
        wind_direction = data.get("wind", {}).get("deg")

        visibility = data.get("visibility")

        # ---------------------------------------------------------
        # 5. Build location description
        # ---------------------------------------------------------
        location_parts = [location_name]

        if state:
            location_parts.append(state)

        if country:
            location_parts.append(country)

        resolved_location = ", ".join(location_parts)

        result = (
            f"OpenWeather resolved the requested location '{city}' "
            f"as {resolved_location} "
            f"(coordinates: {latitude:.4f}, {longitude:.4f}). "
            f"Current weather: {temperature:.1f}°C, "
            f"{weather_description}. "
            f"Feels like {feels_like:.1f}°C. "
            f"Humidity is {humidity}%. "
        )

        if wind_speed is not None:
            result += f"Wind speed is {wind_speed:.1f} m/s. "

        if wind_direction is not None:
            result += f"Wind direction is {wind_direction}°. "

        result += f"Atmospheric pressure is {pressure} hPa."

        if visibility is not None:
            result += f" Visibility is {visibility / 1000:.1f} km."

        return result

    except requests.Timeout:
        return "Weather tool error: OpenWeather request timed out."

    except requests.ConnectionError:
        return "Weather tool error: Could not connect to OpenWeather."

    except requests.HTTPError as exc:
        return f"Weather tool error: OpenWeather request failed: {exc}"

    except requests.RequestException as exc:
        return f"Weather tool error: {exc}"

    except (KeyError, TypeError, ValueError) as exc:
        return (
            f"Weather tool error: Invalid response from OpenWeather: {exc}"
        )

    except Exception as exc:
        return f"Weather tool error: {exc}"