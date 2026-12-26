const GEO='https://geocoding-api.open-meteo.com/v1/search';
const FORECAST='https://api.open-meteo.com/v1/forecast';
const AIR='https://air-quality-api.open-meteo.com/v1/air-quality';

export async function searchCities(query,signal){
 const u=new URL(GEO);u.search=new URLSearchParams({name:query,count:'10',language:'en',format:'json'});
 const r=await fetch(u,{signal});if(!r.ok)throw new Error('Location search failed');const d=await r.json();return d.results||[];
}
export async function getWeather(place,signal){
 const u=new URL(FORECAST);u.search=new URLSearchParams({
 latitude:place.latitude,longitude:place.longitude,
 current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,visibility',
 hourly:'temperature_2m,precipitation_probability,weather_code,wind_speed_10m,relative_humidity_2m',
 daily:'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,precipitation_sum,wind_speed_10m_max',
 timezone:'auto',forecast_days:'7',wind_speed_unit:'kmh'
 });
 const r=await fetch(u,{signal});if(!r.ok)throw new Error('Weather data unavailable');return r.json();
}
export async function getStateSnapshots(states,signal){
 const u=new URL(FORECAST);
 u.search=new URLSearchParams({
 latitude:states.map(s=>s.latitude).join(','),longitude:states.map(s=>s.longitude).join(','),
 current:'temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m',
 daily:'temperature_2m_max,temperature_2m_min,precipitation_probability_max',
 timezone:'Africa/Lagos',forecast_days:'1',wind_speed_unit:'kmh'
 });
 const r=await fetch(u,{signal});if(!r.ok)throw new Error('State overview unavailable');
 const data=await r.json();if(Array.isArray(data))return data;
 // Fallback for providers or proxies that do not return multi-coordinate arrays.
 const output=new Array(states.length);let cursor=0;
 const workers=Array.from({length:5},async()=>{while(cursor<states.length){const i=cursor++;try{output[i]=await getWeather(states[i],signal)}catch{output[i]=null}}});
 await Promise.all(workers);return output;
}
export async function getAirQuality(place,signal){
 const u=new URL(AIR);u.search=new URLSearchParams({latitude:place.latitude,longitude:place.longitude,current:'pm10,pm2_5,us_aqi',timezone:'auto'});
 const r=await fetch(u,{signal});if(!r.ok)throw new Error('Air quality unavailable');return r.json();
}
export function weatherInfo(code){
 if(code===0)return{label:'Clear sky',icon:'sun'};
 if([1,2].includes(code))return{label:code===1?'Mainly clear':'Partly cloudy',icon:'cloud-sun'};
 if(code===3)return{label:'Overcast',icon:'cloud'};
 if([45,48].includes(code))return{label:'Foggy',icon:'cloud-fog'};
 if([51,53,55,56,57].includes(code))return{label:'Drizzle',icon:'cloud-drizzle'};
 if([61,63,65,66,67,80,81,82].includes(code))return{label:'Rain showers',icon:'cloud-rain'};
 if([71,73,75,77,85,86].includes(code))return{label:'Snow',icon:'snowflake'};
 if([95,96,99].includes(code))return{label:'Thunderstorm',icon:'cloud-lightning'};
 return{label:'Changeable',icon:'cloud'};
}
