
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
  cedulaEspecialidad: string;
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

    {
      id: 'esp1',
      titulo: 'Especialidad 1',
      especialistas: [
        {
          nombre: 'Dr. Nombre Apellido',
          especialidades: ['Especialidad 1', 'Especialidad 2'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
        {
          nombre: 'Dra. Nombre Apellido',
          especialidades: ['Especialidad 1'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
        {
          nombre: 'Dr. Nombre Apellido',
          especialidades: ['Especialidad 1'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
      ]
    },

    {
      id: 'esp2',
      titulo: 'Especialidad 2',
      especialistas: [
        {
          nombre: 'Dra. Nombre Apellido',
          especialidades: ['Especialidad 2'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        }
      ]
    },

    {
      id: 'esp3',
      titulo: 'Especialidad 3',
      especialistas: [
        {
          nombre: 'Dr. Nombre Apellido',
          especialidades: ['Especialidad 3'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
        {
          nombre: 'Dra. Nombre Apellido',
          especialidades: ['Especialidad 3', 'Especialidad 1'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        }
      ]
    },

    {
      id: 'esp4',
      titulo: 'Especialidad 4',
      especialistas: [
        {
          nombre: 'Dr. Nombre Apellido',
          especialidades: ['Especialidad 4', 'Especialidad 2'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
        {
          nombre: 'Dra. Nombre Apellido',
          especialidades: ['Especialidad 4'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        }
      ]
    },

    {
      id: 'esp5',
      titulo: 'Especialidad 5',
      especialistas: [
        {
          nombre: 'Dr. Nombre Apellido',
          especialidades: ['Especialidad 5'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
        },
        {
          nombre: 'Dra. Nombre Apellido',
          especialidades: ['Especialidad 5'],
          cedulaProfesional: '00000000',
          cedulaEspecialidad: '00000000'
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
