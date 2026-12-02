<script setup lang="ts">
<<<<<<< HEAD
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import CartPanel from './components/CartPanel.vue'
import AyudaFlotante from './components/AyudaFlotante.vue'
import { useSesion } from './composables/useSesion'

const { usuarioActual } = useSesion()
=======
import { ref, computed } from 'vue'
import { productosDestacados, publicacionesInsta } from './constants/tienda'

const galeriaFotos = ref([
  { id: 1, img: '/media/gl1.jpg' },
  { id: 2, img: '/media/gl2.jpg' },
  { id: 3, img: '/media/gl3.jpg' },
  { id: 4, img: '/media/gl4.jpg' }
])

const productoSeleccionado = ref<any>(null)
const modalAbierto = ref(false)
const correoSuscripcion = ref('')
const mostrarGuiaTallas = ref(false)
const imagenActiva = ref('')
const tallaElegida = ref('')
const colorElegido = ref('')
const cantidadElegida = ref(1)
const carrito = ref<any[]>([])
const mostrarCarrito = ref(false)

const sumarCantidad = () => { cantidadElegida.value++ }
const restarCantidad = () => { if (cantidadElegida.value > 1) cantidadElegida.value-- }

const abrirProducto = (producto: any) => {
  productoSeleccionado.value = producto
  tallaElegida.value = producto.tallas[0]
  colorElegido.value = producto.colores[0] 
  cantidadElegida.value = 1
  imagenActiva.value = producto.imagenes[0]
  
  modalAbierto.value = true
}

const cerrarProducto = () => { modalAbierto.value = false }
const toggleCarrito = () => { mostrarCarrito.value = !mostrarCarrito.value }

const agregarAlCarrito = () => {
  const idUnico = `${productoSeleccionado.value.id}-${tallaElegida.value}-${colorElegido.value}`
  const itemExistente = carrito.value.find(item => item.idUnico === idUnico)
  
  if (itemExistente) {
    itemExistente.cantidad += cantidadElegida.value
  } else {
    carrito.value.push({ 
      ...productoSeleccionado.value, 
      idUnico: idUnico,
      tallaSeleccionada: tallaElegida.value,
      colorSeleccionado: colorElegido.value,
      cantidad: cantidadElegida.value,
      imagen: productoSeleccionado.value.imagenes[0] 
    })
  }
  cerrarProducto()
  mostrarCarrito.value = true
}

const eliminarDelCarrito = (idUnico: string) => {
  carrito.value = carrito.value.filter(item => item.idUnico !== idUnico)
}

const totalArticulos = computed(() => carrito.value.reduce((tot, item) => tot + item.cantidad, 0))
const totalPrecio = computed(() => carrito.value.reduce((tot, item) => tot + (item.precio * item.cantidad), 0))

const generarLinkWhatsApp = computed(() => {
  let mensaje = '¡Qué tal Drizz Off! Listo para dominar. Mi pedido es:%0A%0A'
  carrito.value.forEach(item => { 
    mensaje += `- ${item.cantidad}x ${item.nombre} (Talla: ${item.tallaSeleccionada} | Color: ${item.colorSeleccionado}) - $${item.precio * item.cantidad} MXN%0A` 
  })
  mensaje += `%0A*TOTAL A PAGAR: $${totalPrecio.value} MXN*`
  return `https://wa.me/529334063995?text=${mensaje}`
})
>>>>>>> 5c31594eaa1d1d7ee22ccace422fda6e519a8f1d
</script>

<template>
  <div class="layout-landing">
<<<<<<< HEAD
    <Navbar />
    <RouterView />
    <Footer />
    <CartPanel v-if="usuarioActual" />
    <AyudaFlotante />
  </div>
</template>
=======
    <!-- NAVBAR -->
    <nav class="navbar">
      <a href="#inicio" class="logo-marca">
        <img src="/media/logo.png" alt="Drizz Off Logo" class="logo-img" />
      </a>
      <ul class="enlaces-desktop">
        <li><a href="#inicio">INICIO</a></li>
        <li><a href="#destacados">DESTACADOS</a></li>
        <li><a href="#comunidad">COMUNIDAD</a></li>
        <li><a href="#historia">HISTORIA</a></li>
        <li><a href="#galeria">GALERÍA</a></li>
        <li><a href="#contacto">CONTACTO</a></li>
      </ul>
      <div class="nav-der">
        <div class="contenedor-carrito-icono" @click="toggleCarrito">
          <span class="icono">🛒</span>
          <span v-if="totalArticulos > 0" class="contador-badge">{{ totalArticulos }}</span>
        </div>
      </div>
    </nav>

    <!-- HERO BANNER -->
    <header id="inicio" class="hero-section">
      <video class="video-fondo" autoplay loop muted playsinline>
        <source src="/media/hero2.mp4" type="video/mp4">
      </video>
      
      <div class="hero-overlay">
        <h2>DON'T JUST TRAIN, DOMINATE.</h2>
        <a href="#destacados" class="btn-primario">VER DESTACADOS</a>
      </div>
    </header>

    <!-- PRODUCTOS DESTACADOS -->
    <section id="destacados" class="seccion bg-oscuro">
      <h3 class="titulo-seccion">EL EQUIPO PESADO</h3>
      <div class="grid-destacados">
        <article v-for="item in productosDestacados" :key="item.id" class="tarjeta-producto" @click="abrirProducto(item)">
          <div class="imagen-contenedor">
            <img :src="item.imagenes[0]" :alt="item.nombre" />
            <span :class="item.stock ? 'badge-disponible' : 'badge-agotado'">
              {{ item.stock ? 'EN STOCK' : 'SOLD OUT' }}
            </span>
          </div>
          <div class="info-producto">
            <h4>{{ item.nombre }}</h4>
            <p class="precio">${{ item.precio.toFixed(2) }} MXN</p>
          </div>
        </article>
      </div>
    </section>

    <!-- COMUNIDAD -->
    <section id="comunidad" class="seccion">
      <h3 class="titulo-seccion">LA TRINCHERA</h3>
      <p class="subtitulo-seccion">Nuestra comunidad dominando. Etiquétanos en Instagram.</p>
      
      <div class="grid-instagram">
        <div v-for="post in publicacionesInsta" :key="post.id" class="post-ig-iframe">
          <iframe 
            :src="post.urlIframe" 
            width="100%" 
            height="500" 
            frameborder="0" 
            scrolling="no" 
            allowtransparency="true"
            class="iframe-redes"
          ></iframe>
        </div>
      </div>
    </section>

    <!-- HISTORIA -->
    <section id="historia" class="seccion bg-oscuro">
      <div class="grid-historia">
        <div class="imagen-historia">
          <img src="/media/historia.jpg" alt="Historia Drizz Off">
        </div>
        <div class="texto-historia">
          <h3 class="titulo-seccion izq">EL PROCESO CRUDO</h3>
          <p>Drizz Off nació lejos del glamour de las redes sociales. Nació en los gimnasios de hierro viejo, donde el sudor y la disciplina son la única moneda de cambio.</p>
          <p>No somos una marca de moda fitness. Somos la armadura de los underdogs. De los que entrenan lloviendo, de los que se levantan a las 5 AM. Nuestro objetivo es simple: fabricar el equipo más resistente, pesado y agresivo para que domines tu entrenamiento en silencio.</p>
          <p>Cualquiera puede entrenar. Dominar es la intención.</p>
        </div>
      </div>
    </section>

    <!-- GALERÍA -->
    <section id="galeria" class="seccion">
      <h3 class="titulo-seccion">EN ACCIÓN</h3>
      <div class="carrusel-galeria">
        <div v-for="foto in galeriaFotos" :key="foto.id" class="item-galeria">
          <img :src="foto.img" alt="Galería Drizz Off">
        </div>
      </div>
      <p class="instruccion-scroll">← Desliza para ver más →</p>
    </section>

    <!-- CONTACTO -->
    <footer id="contacto" class="footer-sitio bg-oscuro">
      <div class="grid-footer">
        <div class="col-footer">
          <h1 class="logo-footer">DRIZZ OFF</h1>
          <p class="eslogan-footer">The Underdog Brand.</p>
        </div>
        <div class="col-footer">
          <h4>ÚNETE A LA LEGIÓN</h4>
          <input type="email" v-model="correoSuscripcion" placeholder="Tu correo electrónico" class="input-correo">
          <p v-if="correoSuscripcion" class="feedback-correo">Te avisaremos de nuevos drops a: <br>{{ correoSuscripcion }}</p>
        </div>
        <div class="col-footer">
          <h4>REDES</h4>
          <a href="#">Instagram</a><br>
          <a href="#">TikTok</a><br>
          <a href="#">Facebook</a>
        </div>
      </div>
      <div class="divisor-footer"></div>
      <p class="copyright">© 2026 Drizz Off. Todos los derechos reservados.</p>
    </footer>

    <!-- MODAL DE PRODUCTO -->
    <div v-if="modalAbierto && productoSeleccionado" class="overlay-modal" @click.self="cerrarProducto">
      <div class="modal-producto">
        <button class="btn-cerrar-modal" @click="cerrarProducto">✕</button>
        <div class="modal-grid">
          
          <div class="modal-img">
            <img :src="imagenActiva" :alt="productoSeleccionado.nombre" class="img-principal">
            <div class="galeria-miniaturas">
              <img 
                v-for="(img, index) in productoSeleccionado.imagenes" 
                :key="index"
                :src="img" 
                :class="{ 'miniatura-activa': imagenActiva === img }"
                @click="imagenActiva = img"
                alt="Vista del producto"
              >
            </div>
          </div>
            
          <div class="modal-info">
            <h2>{{ productoSeleccionado.nombre }}</h2>
            <p class="modal-precio">${{ productoSeleccionado.precio.toFixed(2) }} MXN</p>
            <p class="modal-gramaje">{{ productoSeleccionado.gramaje }} | {{ productoSeleccionado.estilo }}</p>
            <div class="modal-divisor"></div>
            <p class="modal-desc">{{ productoSeleccionado.descripcion }}</p>

            <!-- SELECCION DE COLOR -->
            <div class="tallas-container">
              <span class="etiqueta-talla">Color: <strong>{{ colorElegido }}</strong></span>
              <div class="caja-tallas">
                <span 
                  v-for="color in productoSeleccionado.colores" 
                  :key="color" 
                  class="cuadro-talla"
                  :class="{ 'talla-activa': colorElegido === color }"
                  @click="colorElegido = color"
                >
                  {{ color }}
                </span>
              </div>
            </div>

            <!-- SELECCION DE TALLA -->
            <div class="tallas-container">
              <div class="tallas-header">
                <span class="etiqueta-talla">Talla: <strong>{{ tallaElegida }}</strong></span>
                <button class="link-guia" @click="mostrarGuiaTallas = true">📏 Guía de Ajuste</button>
              </div>
              <div class="caja-tallas">
                <span 
                  v-for="talla in productoSeleccionado.tallas" 
                  :key="talla" 
                  class="cuadro-talla"
                  :class="{ 'talla-activa': tallaElegida === talla }"
                  @click="tallaElegida = talla"
                >
                  {{ talla }}
                </span>
              </div>
            </div>

            <!-- CANTIDAD -->
            <div class="cantidad-container">
              <span class="etiqueta-talla">Cantidad:</span>
              <div class="selector-cantidad">
                <button @click="restarCantidad">-</button>
                <span>{{ cantidadElegida }}</span>
                <button @click="sumarCantidad">+</button>
              </div>
            </div>

            <!-- BOTÓN AÑADIR -->
            <button 
              class="btn-agregar-grande" 
              :disabled="!productoSeleccionado.stock"
              @click="agregarAlCarrito"
            >
              {{ productoSeleccionado.stock ? 'AÑADIR A LA BOLSA - $' + (productoSeleccionado.precio * cantidadElegida).toFixed(2) : 'AGOTADO' }}
            </button>

            <!-- CREDENCIALES -->
            <div class="credenciales-box">
              <h4>Credenciales:</h4>
              <ul>
                <li v-for="(caracteristica, index) in productoSeleccionado.caracteristicas" :key="index">
                  {{ caracteristica }}
                </li>
              </ul>
            </div>
            
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL GUÍA DE TALLAS -->
    <div v-if="mostrarGuiaTallas" class="overlay-modal guia-overlay" @click.self="mostrarGuiaTallas = false">
      <div class="modal-tallas">
        <button class="btn-cerrar-modal" @click="mostrarGuiaTallas = false">✕</button>
        <h3 class="titulo-seccion">CÓDIGO DE AJUSTE</h3>
        <p class="texto-guia">Nuestro modelo mide 175cm, pesa 85kg y lleva una talla L, para un look oversized fiel a nuestro estilo. Elige tu talla habitual para un ajuste similar.</p>
        
        <div class="tabla-contenedor">
          <table class="tabla-tallas">
            <thead>
              <tr>
                <th>Altura \ Peso</th>
                <th>55-60</th><th>61-65</th><th>66-70</th><th>71-75</th><th>76-80</th><th>81-85</th><th>86-90</th><th>91-95</th><th>96-100</th><th>101-110</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>160-165 cm</td><td>S</td><td>S</td><td>M</td><td>M</td><td>M</td><td>L</td><td>XL</td><td>XL</td><td>XXL</td><td>XXL</td></tr>
              <tr><td>166-170 cm</td><td>S</td><td>S</td><td>M</td><td>M</td><td>M</td><td>L</td><td>L</td><td>XL</td><td>XL</td><td>XXL</td></tr>
              <tr><td>171-175 cm</td><td>S</td><td>M</td><td>M</td><td>M</td><td>L</td><td>L</td><td>XL</td><td>XL</td><td>XXL</td><td>XXL</td></tr>
              <tr><td>176-180 cm</td><td>M</td><td>M</td><td>M</td><td>L</td><td>L</td><td>XL</td><td>XL</td><td>XXL</td><td>XXL</td><td>-</td></tr>
              <tr><td>181-185 cm</td><td>M</td><td>M</td><td>L</td><td>L</td><td>XL</td><td>XL</td><td>XXL</td><td>XXL</td><td>-</td><td>-</td></tr>
              <tr><td>186-190 cm</td><td>L</td><td>L</td><td>XL</td><td>XL</td><td>XL</td><td>XXL</td><td>XXL</td><td>-</td><td>-</td><td>-</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- CARRITO -->
    <div class="overlay-carrito" v-show="mostrarCarrito">
      <div class="fondo-oscuro" @click="toggleCarrito"></div>
      <aside class="panel-carrito">
        <div class="cabecera-carrito">
          <h3>TU BOLSA ({{ totalArticulos }})</h3>
          <button class="btn-cerrar" @click="toggleCarrito">✕</button>
        </div>
        
        <div class="cuerpo-carrito">
          <div v-if="carrito.length === 0" class="carrito-vacio"><p>Tu bolsa está vacía.</p></div>
          <div v-else class="lista-items">
            <div v-for="item in carrito" :key="item.idUnico" class="item-carrito">
              <img :src="item.imagen" :alt="item.nombre" />
              <div class="detalles-item">
                <h5>{{ item.nombre }}</h5>
                <p class="item-talla">Talla: <strong>{{ item.tallaSeleccionada }}</strong> | {{ item.colorSeleccionado }}</p>
                <p class="item-precio">${{ item.precio.toFixed(2) }} x {{ item.cantidad }}</p>
              </div>
              <button class="btn-eliminar" @click="eliminarDelCarrito(item.idUnico)">✕</button>
            </div>
          </div>
        </div>
        
        <div class="pie-carrito">
          <div class="total-carrito"><span>TOTAL:</span><span>${{ totalPrecio.toFixed(2) }} MXN</span></div>
          <a :href="generarLinkWhatsApp" target="_blank" class="btn-whatsapp">COMPLETAR PEDIDO</a>
        </div>
      </aside>
    </div>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Special+Elite&display=swap');

/* GLOBAL */
:global(html) { scroll-behavior: smooth; }
.layout-landing { background-color: #050505; color: #ffffff; font-family: 'Helvetica Neue', Arial, sans-serif; }
.seccion { padding: 100px 5%; max-width: 1400px; margin: 0 auto; }
.bg-oscuro { background-color: #0a0a0a; max-width: 100%; }
.titulo-seccion { font-family: 'Archivo Black', sans-serif; font-size: 2.5rem; text-align: center; margin-bottom: 20px; text-transform: uppercase; }
.subtitulo-seccion { text-align: center; color: #aaa; margin-bottom: 50px; font-size: 1.1rem; }
.titulo-seccion.izq { text-align: left; }

/* NAVBAR */
.navbar { position: sticky; top: 0; background-color: rgba(5, 5, 5, 0.98); border-bottom: 1px solid #222; display: flex; justify-content: space-between; align-items: center; padding: 15px 40px; z-index: 1000; }
.logo-marca { 
  display: flex; 
  align-items: center; 
  text-decoration: none; 
}
.logo-img {
  height: 40px; width: auto;object-fit: contain;transition: transform 0.3s ease;}
.logo-marca:hover .logo-img {transform: scale(1.05);}
.enlaces-desktop { display: flex; list-style: none; gap: 30px; margin: 0; padding: 0; }
.enlaces-desktop a { color: #ffffff; text-decoration: none; font-size: 0.85rem; font-weight: bold; letter-spacing: 1px; transition: color 0.3s; }
.enlaces-desktop a:hover { color: #888; }
.icono { font-size: 1.5rem; cursor: pointer; }
.contenedor-carrito-icono { position: relative; }
.contador-badge { position: absolute; top: -5px; right: -10px; background-color: #ffffff; color: #000000; border-radius: 50%; font-size: 0.75rem; padding: 2px 7px; font-weight: bold; }

/* HERO VIDEO */
.hero-section { position: relative; height: 90vh; display: flex; align-items: center; justify-content: center; text-align: center; overflow: hidden;}
.video-fondo { position: absolute; top: 50%; left: 50%; min-width: 100%; min-height: 100%; transform: translateX(-50%) translateY(-50%); z-index: 0; filter: grayscale(100%) brightness(0.3); object-fit: cover;}
.hero-overlay { position: relative; z-index: 1; }
.hero-overlay h2 { font-family: 'Archivo Black', sans-serif; font-size: 5rem; margin-bottom: 30px; }
.btn-primario { display: inline-block; background-color: #ffffff; color: #000000; padding: 18px 45px; text-decoration: none; font-family: 'Archivo Black', sans-serif; font-size: 1.1rem; transition: transform 0.2s; }
.btn-primario:hover { transform: scale(1.05); }

/* DESTACADOS */
.grid-destacados { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; max-width: 1000px; margin: 0 auto; }
.tarjeta-producto { cursor: pointer; transition: transform 0.3s; background-color: #111; position: relative;}
.tarjeta-producto:hover { transform: translateY(-10px); box-shadow: 0 10px 30px rgba(255,255,255,0.05); }
.imagen-contenedor { aspect-ratio: 3/4; overflow: hidden; position: relative;}
.imagen-contenedor img { width: 100%; height: 100%; object-fit: cover; }
.badge-disponible { position: absolute; top: 15px; right: 15px; background: #ffffff; color: #000; padding: 5px 12px; font-weight: bold; font-family: 'Archivo Black', sans-serif; font-size: 0.85rem;}
.badge-agotado { position: absolute; top: 15px; right: 15px; background: #333333; color: #888; padding: 5px 12px; font-weight: bold; font-family: 'Archivo Black', sans-serif; font-size: 0.85rem;}
.info-producto { padding: 25px; text-align: center; }
.info-producto h4 { margin: 0 0 10px; font-size: 1.4rem; font-family: 'Archivo Black', sans-serif;}
.precio { color: #aaa; font-size: 1.1rem; }

/* COMUNIDAD INSTAGRAM */
.grid-instagram { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
.post-ig-iframe { background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.5);}.iframe-redes {border: none;overflow: hidden;width: 100%;}

/* HISTORIA */
.grid-historia { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; max-width: 1100px; margin: 0 auto;}
.texto-historia p { font-family: 'Special Elite', monospace; font-size: 1.15rem; line-height: 1.8; color: #ccc; margin-bottom: 25px; }
.imagen-historia img { width: 100%; aspect-ratio: 3/4; object-fit: cover; filter: grayscale(100%) contrast(1.2); }

/* GALERÍA CARRUSEL */
.carrusel-galeria { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 20px; padding-bottom: 20px; scrollbar-width: none; }
.carrusel-galeria::-webkit-scrollbar { display: none; }
.item-galeria { flex: 0 0 70%; scroll-snap-align: center; }
.item-galeria img { width: 100%; height: 600px; object-fit: cover; border: 1px solid #333; }
.instruccion-scroll { text-align: center; color: #666; font-family: 'Special Elite', monospace; margin-top: 15px; }

/* CONTACTO FOOTER */
.footer-sitio { padding: 80px 5% 40px; }
.grid-footer { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto; text-align: left; }
.logo-footer { font-family: 'Archivo Black', sans-serif; font-size: 2.5rem; margin: 0; }
.col-footer h4 { font-family: 'Archivo Black', sans-serif; margin-bottom: 20px; color: #fff;}
.col-footer a { color: #888; text-decoration: none; line-height: 2; display: block; }
.col-footer a:hover { color: #fff; }
.eslogan-footer { font-family: 'Special Elite', monospace; color: #fff; margin-top: 10px;}
.input-correo { width: 100%; padding: 12px; background-color: #111; border: 1px solid #333; color: white; margin-bottom: 10px; font-family: 'Special Elite', monospace;}
.feedback-correo { color: #888; font-size: 0.9rem; font-family: 'Special Elite', monospace; line-height: 1.5;}
.divisor-footer { height: 1px; background-color: #222; margin: 50px auto 20px; max-width: 1200px; }
.copyright { text-align: center; color: #555; font-size: 0.9rem; }

/* MODAL PRODUCTO */
.overlay-modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.85); z-index: 2000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(5px); }
.modal-producto { background-color: #050505; border: 1px solid #333; width: 90%; max-width: 900px; position: relative; padding: 40px; max-height: 90vh; overflow-y: auto;}
.btn-cerrar-modal { position: absolute; top: 15px; right: 20px; background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; z-index: 10; }
.modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.modal-img { position: sticky; top: 0;}
.img-principal { width: 100%; aspect-ratio: 3/4; object-fit: cover; margin-bottom: 15px; border: 1px solid #333; }

/* ESTILOS DE GALERÍA DE MINIATURAS */
.galeria-miniaturas { display: flex; gap: 15px; overflow-x: auto; scrollbar-width: none; }
.galeria-miniaturas::-webkit-scrollbar { display: none; }
.galeria-miniaturas img { width: 80px; height: 100px; object-fit: cover; cursor: pointer; border: 2px solid transparent; opacity: 0.5; transition: all 0.3s ease; }
.galeria-miniaturas img:hover { opacity: 0.8; }
.galeria-miniaturas .miniatura-activa { border-color: #ffffff; opacity: 1; }

.modal-info h2 { font-family: 'Archivo Black', sans-serif; font-size: 2.2rem; margin: 0 0 10px 0; text-transform: uppercase; }
.modal-precio { font-size: 1.5rem; font-weight: bold; margin: 0 0 10px 0; }
.modal-gramaje { color: #888; margin: 0 0 20px 0; }
.modal-divisor { height: 1px; background-color: #333; margin: 20px 0; }
.modal-desc { line-height: 1.6; color: #ccc; margin-bottom: 30px; font-size: 0.95rem;}

.tallas-container { margin-bottom: 20px; }
.tallas-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px;}
.link-guia { background: none; border: none; color: #aaa; text-decoration: underline; cursor: pointer; font-size: 0.85rem;}
.link-guia:hover { color: #fff; }
.cantidad-container { margin-bottom: 30px; }
.etiqueta-talla { display: block; color: #aaa; font-size: 0.85rem; margin-bottom: 10px;}
.etiqueta-talla strong { color: #fff; font-size: 1rem;}
.caja-tallas { display: flex; gap: 10px; flex-wrap: wrap;}
.cuadro-talla { border: 1px solid #333; padding: 10px 18px; color: #ccc; cursor: pointer; font-weight: bold; transition: all 0.2s;}
.cuadro-talla:hover { border-color: #888; }
.talla-activa { border-color: #fff; background-color: #fff; color: #000; }

.selector-cantidad { display: inline-flex; align-items: center; border: 1px solid #333; }
.selector-cantidad button { background: none; border: none; color: #fff; font-size: 1.2rem; width: 40px; height: 40px; cursor: pointer; }
.selector-cantidad button:hover { background-color: #111; }
.selector-cantidad span { width: 40px; text-align: center; font-weight: bold; }

.btn-agregar-grande { width: 100%; padding: 20px; background-color: #ffffff; color: #000000; font-family: 'Archivo Black', sans-serif; font-size: 1.1rem; border: none; cursor: pointer; transition: background 0.3s; margin-bottom: 30px;}
.btn-agregar-grande:hover:not(:disabled) { background-color: #ccc; }
.btn-agregar-grande:disabled { background-color: #333; color: #666; cursor: not-allowed; }

/* CREDENCIALES EN MODAL */
.credenciales-box h4 { font-family: 'Archivo Black', sans-serif; margin-bottom: 15px; font-size: 1.1rem;}
.credenciales-box ul { padding-left: 20px; margin: 0; color: #aaa; font-size: 0.9rem; line-height: 1.6;}
.credenciales-box li { margin-bottom: 10px; }

/* MODAL GUIA TALLAS */
.guia-overlay { z-index: 2500; }
.modal-tallas { background-color: #111; padding: 40px; border: 1px solid #333; max-width: 800px; width: 90%; position: relative; }
.texto-guia { color: #ccc; margin-bottom: 20px; text-align: center; line-height: 1.6;}
.tabla-contenedor { overflow-x: auto; }
.tabla-tallas { width: 100%; border-collapse: collapse; text-align: center; font-size: 0.9rem;}
.tabla-tallas th, .tabla-tallas td { border: 1px solid #333; padding: 10px; }
.tabla-tallas th { background-color: #222; font-family: 'Archivo Black', sans-serif; font-size: 0.8rem;}
.tabla-tallas tr:nth-child(even) { background-color: #1a1a1a; }

/* CARRITO LATERAL */
.overlay-carrito { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 3000; display: flex; justify-content: flex-end; }
.fondo-oscuro { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.7); }
.panel-carrito { position: relative; width: 100%; max-width: 400px; background-color: #050505; height: 100%; border-left: 1px solid #333; display: flex; flex-direction: column; }
.cabecera-carrito { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #222; }
.cabecera-carrito h3 { font-family: 'Archivo Black', sans-serif; margin: 0; }
.btn-cerrar { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }
.cuerpo-carrito { flex: 1; overflow-y: auto; padding: 20px; }
.item-carrito { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; background-color: #111; padding: 10px; border: 1px solid #222;}
.item-carrito img { width: 60px; height: 80px; object-fit: cover; }
.detalles-item { flex: 1; }
.detalles-item h5 { margin: 0 0 5px 0; font-size: 0.9rem; }
.item-talla { margin: 0 0 5px 0; color: #888; font-size: 0.8rem; }
.item-precio { margin: 0; color: #ccc; font-size: 0.85rem; }
.btn-eliminar { background: none; border: none; color: #555; font-size: 1.2rem; cursor: pointer; transition: color 0.2s;}
.btn-eliminar:hover { color: #ff4444; }
.pie-carrito { padding: 20px; border-top: 1px solid #222; background-color: #111; }
.total-carrito { display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; margin-bottom: 20px; }
.btn-whatsapp { display: block; text-align: center; background-color: #ffffff; color: #000000; text-decoration: none; padding: 15px; font-family: 'Archivo Black', sans-serif; }
.btn-whatsapp:hover { background-color: #ccc; }

/* RESPONSIVE */
@media (max-width: 900px) {
  .grid-destacados, .grid-historia, .modal-grid { grid-template-columns: 1fr; }
  .enlaces-desktop { display: none; }
  .hero-overlay h2 { font-size: 3.5rem; }
  .item-galeria { flex: 0 0 90%; }
}
</style>
>>>>>>> 5c31594eaa1d1d7ee22ccace422fda6e519a8f1d
