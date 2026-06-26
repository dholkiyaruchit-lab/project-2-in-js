function largest(){
  let a= Number(document.getElementById("n1").value);
  let b=Number(document.getElementById("n2").value);
  let c=Number(document.getElementById("n3").value);

  if(a>b && a>c){
    result.innerText=a+" is Largest";
  }
  else if(b>a && b>c){
    result.innerText=b+" is Largest";
  }
  else{
    result.innerText=c+" is Largest";
  }
}