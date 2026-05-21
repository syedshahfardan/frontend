const API="215cc4d747c74acebb7201904262005";
let Search=document.getElementById(`search`);
let card=document.getElementById(`contain`);
function default_city(){
let city=["Karachi","Lahore","Islamabad"];
}
let api_call=fetch("https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no");
api_call.then((res,rej)=>{
    
})