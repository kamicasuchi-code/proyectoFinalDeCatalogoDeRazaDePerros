# Catálogo de Razas de Perros

## API utilizada
**Dog CEO API** — https://dog.ceo/dog-api/

la api que me proporciono contaba con toda la informacion necesaria como tanto raza de perros como las imagenes de los perros de dichas razas

## Descripción general
mi pagina permite a los usuarios buscar las razas de los perros que les apetesca junto a su imagen y la cantidad de fotos encontradas de esa raza y si no tienes una raza en mente puedes apretar el boton veamos que perro te toca para tener una imagen de una raza aleatoria de perros
![imagen referente a la busqueda de la raza](image.png)
![imagen referente al precionar el boton aleatorio de la pagina](image-1.png)
---

## Peticiones HTTP realizadas

### Petición 1 — Obtener listado de razas
- ocupe el evento (`window.onload`) para poder ejecutar el scrip en los archivos
- **Método:** GET
- ocupe el primer endpoint paragenerar el listado de las razas `https://dog.ceo/api/breeds/list/all` para poder tener disponible la busqueda para elusuario
![muestra del primer endpoint](image-2.png)

### Petición 2 — Obtener imágenes de una raza específica
- implemente la funcion de las busquedad de las razas y meti el segundo endpoint que ayuda a tener los resultados `https://dog.ceo/api/breed/{raza}/images`
- **Método:** GET
![se muetra la parte que genera el resultado de las busquedas](image-3.png)

### Petición 3 — Obtener una imagen aleatoria
 implemente la funcion que genera  Imagen aleatoria `https://dog.ceo/api/breeds/image/random
- **Método:** GET
## Datos que se muestran
los datos que muetran mis targetas son:
1.- imagen del perro de la raza elegida
2.- nombre de la raza del perro mostrada 
## Tecnologías utilizadas
- HTML5
- CSS3 (Flexbox)
- JavaScript
- Fetch API