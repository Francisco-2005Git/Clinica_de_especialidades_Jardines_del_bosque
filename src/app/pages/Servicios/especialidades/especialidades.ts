
import {
  Component,
  ElementRef,
  HostListener,
  afterNextRender,
  computed,
  signal,
  viewChildren,
} from '@angular/core';

interface Especialista {
  nombre: string;
  especialidades: string[];
  cedulaProfesional: string;
  cedulaEspecialidad?: string;
}

interface Categoria {
  id: string;
  titulo: string;
  especialistas: Especialista[];
}

@Component({
  selector: 'app-especialidades',
  imports: [],
  templateUrl: './especialidades.html',
  styleUrl: './especialidades.css',
})
export class Especialidades {

  // Categorías y especialistas
  readonly categorias: Categoria[] = [

    // PEDIATRÍA
    {
      id: 'pediatria',
      titulo: 'Pediatría',
      especialistas: [
        {
          nombre: 'Dr. Eduardo de Jesús González Pérez ',
          especialidades: [
            'Especialidad en Pediatría'
          ],
          cedulaProfesional: '11535550',
          cedulaEspecialidad: ''
        },
        {
          nombre: 'Dra. Berenice Saavedra Milán ',
          especialidades: [
            'Especialidad en Pediatría',
            'Especialidad Neurología Pedriatica'
          ],
          cedulaProfesional: '11805008',
          cedulaEspecialidad: '12331045'
        }
      ]
    },

    // GINECOLOGÍA Y OBSTETRICIA
    {
      id: 'ginecologia',
      titulo: 'Ginecología y Obstetricia',
      especialistas: [
        {
          nombre: 'Dra. Berenice Rocha Mojarras',
          especialidades: [
            'Especialidad en Ginecología y Obstetricia'
          ],
          cedulaProfesional: '12076678',
          cedulaEspecialidad: ''
        },
        {
          nombre: 'Dr. Alberto Arenas Sánchez',
          especialidades: [
            'Especialidad en Ginecología y Obstetricia'
          ],
          cedulaProfesional: '11621078',
          cedulaEspecialidad: ''
        },
        {
          nombre: 'Dr. Cesar Osiel Quintero Martínez',
          especialidades: [
            'Especialidad en Ginecología y Obstetricia',
            'Especialidad en Medicina Materno Fetal'
          ],
          cedulaProfesional: '13119498',
          cedulaEspecialidad: '14208743'
        }
      ]
    },

    // CIRUGÍA
    {
      id: 'cirugia',
      titulo: 'Cirugía',
      especialistas: [
        {
          nombre: 'Dr. Luis Eduardo Hernández Arteaga',
          especialidades: [
            'Especialidad en Cirugía General',
            'Alta Especialidad en Endoscopia Gastrointestinal'
          ],
          cedulaProfesional: '12938528',
          cedulaEspecialidad: '12938529'
        },
        {
          nombre: 'Dr. Salvador Agraz Castillo',
          especialidades: [
            'Especialidad en Angiología y Cirugía Vascular'
          ],
          cedulaProfesional: '2844496',
          cedulaEspecialidad: ''
        }
      ]
    }

  ];

  // Índice de la pestaña activa
  readonly indiceActivo = signal(0);

  // Categoría seleccionada
  readonly categoriaActiva = computed(
    () => this.categorias[this.indiceActivo()]
  );

  // Posición y ancho de la línea indicadora
  readonly inkX = signal(0);
  readonly inkAncho = signal(0);

  // Referencias a los botones
  private readonly botones =
    viewChildren<ElementRef<HTMLButtonElement>>('tabBtn');

  constructor() {
    afterNextRender(() => {
      this.moverInk();
    });
  }

  // Cambiar pestaña
  seleccionar(indice: number): void {

    if (indice < 0 || indice >= this.categorias.length) {
      return;
    }

    this.indiceActivo.set(indice);

    this.moverInk();

    const boton = this.botones()[indice]?.nativeElement;

    // Centrar pestaña en dispositivos pequeños
    boton?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth'
    });
  }

  // Navegación con teclado
  onKeydown(event: KeyboardEvent): void {

    const total = this.categorias.length;
    const actual = this.indiceActivo();

    let nuevo = actual;

    switch (event.key) {

      case 'ArrowRight':
        nuevo = (actual + 1) % total;
        break;

      case 'ArrowLeft':
        nuevo = (actual - 1 + total) % total;
        break;

      case 'Home':
        nuevo = 0;
        break;

      case 'End':
        nuevo = total - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    this.seleccionar(nuevo);

    this.botones()[nuevo]?.nativeElement.focus();
  }

  // Actualizar línea al cambiar tamaño de pantalla
  @HostListener('window:resize')
  onResize(): void {
    this.moverInk();
  }

  // Calcular posición de la línea indicadora
  private moverInk(): void {

    const boton = this.botones()[
      this.indiceActivo()
    ]?.nativeElement;

    if (!boton) {
      return;
    }

    this.inkX.set(boton.offsetLeft);
    this.inkAncho.set(boton.offsetWidth);
  }

}

