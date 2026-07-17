async function update(){
try{
const r=await fetch('/data');
const d=await r.json();
temp.textContent=d.temperature.toFixed?d.temperature.toFixed(1):d.temperature;
hum.textContent=d.humidity.toFixed?d.humidity.toFixed(1):d.humidity;
pump.textContent=d.pump?'ON':'OFF';
fan.textContent=d.fan?'ON':'OFF';
}catch(e){console.log(e);}
}
setInterval(update,2000);update();