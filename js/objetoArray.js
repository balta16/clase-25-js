const objetoArray = () => {
  /*
        POO (Programacion Orientada a Objetos)
            => Clases -> Plantillas
                -> Propiedades (Variables)
                -> Metodos (Funciones)
            => Objetos -> Copia de las plantilla - instancia de clase
                -> Objeto HTML
                    -> Propiedades
                        -> innerHTML
                        -> innerText
                    -> Metodos
                        -> addEventListener()
                -> Objeto Date
                    -> Metodo
                        -> getDay
                -> Objeto Evento
                    -> Propiedades
                        -> target
                    -> Metodo
                        -> preventDefault()
                -> Objeto Array
                    -> Propiedades 
                        -> length
                    -> Metodos
                        -> push(cb)
                        -> forEach(cb) -> recorre cada elemento, no retorna nada
                        -> map(cb) -> retorna un nuevo array transformado
                        -> filter(cb) -> devuelve un nuevo array con los que cumplen la condición.
                        -> find(cb) -> devuelve el primer elemento que cumple la condición.
                        -> includes(cb) 
                -> Objeto Object
                -> Objeto Function
                -> Objeto String
                    -> Metodos
                        -> includes("")
                -> Objeto Number


        Funcion de primer orden 
            -> Funcion que recibe una funcion como parametro y/o retorna una funcion 

        Funcion Callback
            -> Funcion que se pasa como argumento de otra para que esta la ejecute
     */

  const colores = ["Rojo", "Amarillo", "Verde"];
  // const arr = new Array(); -> Instancia del objeto array

  console.log(".forEach");
  // forEach - Recibe una callback para que se ejecute con cada valor almacenado dentro del array. La callbak debe recibir al menos 1 parametro para almacenar el valor actual. Puede recibir un segundo parametro para almacenar el valor del indice actual

  // Ejecucion  de funcion -> Paso como argumento el array colores
  forEachMethod(colores);

  console.log(" ");
  console.log(".map");
  // map - Recibe una callback para que se ejecute con cada valor almacenado dentro del array. La callbak debe recibir al menos 1 parametro para almacenar el valor actual. Puede recibir un segundo parametro para almacenar el valor del indice actual. Cuando se ejecuta map, esta retorna un nuevo array que usa los valores almacenados en el array original para crear nueva informacion

  console.log(" ");
  console.log(".filter");
  // filter - Usar filter, crea un nuevo array. La callback de filter debe retornar un boolean para saber si es necesario incluir el elemento actual en el nuevo array

  filterMethod();

  console.log(" ");
  console.log(".find");
  // find - La callback de find debe retornar un booleano para saber si es necesario retornar el elemento

  findMethod();

  console.log(" ");
  console.log(".includes");
  //includes - No recibe una callback. Recibe el dato que quiero buscar

  includesMethod();
};

const date = new Date(); // Instancia del Objeto Date

const data = "algo";
console.log(data.toLocaleUpperCase());

const fnPrimerOrden = (cb) => cb(); // Funcion de primer orden
const fnPrimerOrden1 = () => {
  return () => {
    console.log("hola");
  };
};

// const obtenerFnInterna = fnPrimerOrden1();
// console.log(fnPrimerOrden1);
// obtenerFnInterna();

// Declaracion de funcion -> Agrego parametro para recibir el array colores
const forEachMethod = (colores) => {
  //En esta ejecucion quiero mostrar los valores en consola
  // paraCada((color) => console.log(color));

  //Para esta otra ejecucion quiero mostrar los valores y el indice en consola
  //paraCada((color, i) => console.log(`soy el ${color} en el indice: ${i}`));

  colores.forEach((color) => console.log(color));
  colores.forEach((color, i) =>
    console.log(`soy el ${color} en el indice: ${i}`)
  );
};

const mapMethod = (colores) => {
  const newArr = mapear(colores, function (color, i) {
    return `soy el ${color} en el indice: ${i}`;
  });
  console.log(newArr);

  mapExample();
};

const createArticle = (certificado) => `<article class="certificate">
    <h4>${certificado.nombre}</h4>
    <p>${certificado.nota}</p>
    <p>${certificado.fecha}</p>
    </article>`;

const mapExample = () => {
  const certificados = [
    { nombre: "JavaScript", nota: 95, fecha: "26/08/2024" }, // i = 0
    { nombre: "HTML", nota: 80, fecha: "27/08/2024" }, // i = 1
    { nombre: "CSS", nota: 90, fecha: "28/08/2024" }, // i = 2
  ];

  const mapSection = document.getElementById("map");

  const html = certificados.map(createArticle).join("");

  mapSection.innerHTML += html;
};

objetoArray();
mapExample();

const filterMethod = () => {
  const usuarios = [
    { nombre: "Pepe", pass: 1234, id: 1 }, // i = 0
    { nombre: "Pepa", pass: 1234, id: 2 }, // i = 1
    { nombre: "Pepin", pass: 1234, id: 3 }, // i = 2
  ];
  const usuariosFiltrados = filtrar(usuarios, (usuario) => usuario.id !== 2);
};

const findMethod = () => {
  const cart = [
    { nombre: "Coca-Cola", precio: 1.5, cantidad: 5, id: 1 }, // i = 0
    { nombre: "Pepsi", precio: 1.5, cantidad: 3, id: 2 }, // i = 1
    { nombre: "Sprite", precio: 1.5, cantidad: 7, id: 3 }, // i = 2
  ];

  //const elementoEncontrado = buscar(cart, (producto) => producto.id === 3)
  const elementoEncontrado = cart.find((producto) => producto.id === 3);
};

const includesMethod = () => {
  const numbers = [1, 2, 3, 4, 5];

  console.log(
    "El valor 3 se encuntra en el array numbers?",
    incluye(numbers, 3)
  );
};
