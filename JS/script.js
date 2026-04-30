// exhabition
const read_display = document.getElementById('display');
// arthimathic
function appendVal(value){
       read_display.value += value;
}
// clear
function clearDisplay(){
       read_display.value='';
}

// cal
function calculate(){
       try{
              read_display.value = eval(read_display.value);
       }catch(e){
              read_display = 'Error';
       }
}