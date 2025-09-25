// Replicar metodo forEach
function paraCada(colores, cb) {
  for (let i = 0; i < colores.length; i++) {
    const color = colores[i];
    cb(color, i);
  }
}

//Replicar metodo map
function mapear(colores, cb) {
  const arr = [];
  for (let i = 0; i < colores.length; i++) {
    const color = colores[i];
    const valorRetornado = cb(color, i);
    arr.push(valorRetornado);
  }
  return arr;
}

//Replicar metodo filter
function filtrar(arr, cb) {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const el = arr[i];
    const deboAgregar = cb(el, i);
    if (deboAgregar) {
      newArr.push(el);
    }
  }
  return newArr;
}

//Replicar el metodo find
function buscar(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    const el = arr[i];
    const deboRetornar = cb(el, i); // deboRetornar: true => Encontre el elemento que buscaba
    if (deboRetornar) return el;
  }
}

//Replicar el metodo includes
function incluye(arr, dato) {
  for (let i = 0; i < arr.length; i++) {
    const el = arr[i];
    const existe = el === dato; //existe: true => El elemento existe
    if (existe) return true;
  }
}
