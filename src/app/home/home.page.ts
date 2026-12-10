
import { Component, ChangeDetectorRef, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonSkeletonText,
  IonLabel,
  AlertController,
  ToastController,
  AnimationController
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';

import { Ejercicio } from '../interfaces/ejercicio';
import { EjercicioItemComponent } from '../components/ejercicio-item/ejercicio-item.component';
import { HeaderComponent } from '../components/header/header.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonSkeletonText,
    IonLabel,
    EjercicioItemComponent,
    HeaderComponent
  ]
})
export class HomePage {

  @ViewChild('rejillaEjercicios', { read: ElementRef })
  rejillaEjercicios!: ElementRef<HTMLElement>;

  cargando: boolean = true;

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef,
    private animationCtrl: AnimationController
  ) {
    addIcons({ addOutline });

    setTimeout(async () => {
      this.cargando = false;
      this.cdr.detectChanges();

      const animacion = this.animationCtrl.create()
        .addElement(this.rejillaEjercicios.nativeElement)
        .duration(700)
        .fromTo('opacity', '0', '1')
        .fromTo('transform', 'translateY(20px)', 'translateY(0)');

      await animacion.play();

      console.log('Carga finalizada');
    }, 2000);
  }

  listaDeEjercicios: Ejercicio[] = [
    {
      id: 1,
      nombre: 'Press de banca',
      grupoMuscular: 'Pecho',
      dificultad: 'Intermedio',
      descripcion: 'Ejercicio para trabajar el pecho.',
      favorito: true,
      fechaRegistro: '2026-10-12',
      imagen: 'assets/ejercicios/pressbanca.jpg'
    },
    {
      id: 2,
      nombre: 'Sentadillas',
      grupoMuscular: 'Piernas',
      dificultad: 'Intermedio',
      descripcion: 'Ejercicio para trabajar las piernas.',
      favorito: false,
      fechaRegistro: '2026-10-12',
      imagen: 'assets/ejercicios/sentadilla.jpg'
    },
    {
      id: 3,
      nombre: 'Curl de bíceps',
      grupoMuscular: 'Brazos',
      dificultad: 'Principiante',
      descripcion: 'Ejercicio para trabajar los bíceps.',
      favorito: true,
      fechaRegistro: '2026-10-12',
      imagen: 'assets/ejercicios/curlbiceps.jpg'
    },
    {
      id: 4,
      nombre: 'Peso muerto',
      grupoMuscular: 'Espalda',
      dificultad: 'Avanzado',
      descripcion: 'Trabaja la espalda y los glúteos.',
      favorito: false,
      fechaRegistro: '2026-10-23',
      imagen: 'assets/ejercicios/peso muerto.jpg'
    },
    {
      id: 5,
      nombre: 'Press militar',
      grupoMuscular: 'Hombros',
      dificultad: 'Intermedio',
      descripcion: 'Fortalece los hombros y los tríceps.',
      favorito: false,
      fechaRegistro: '2026-10-23',
      imagen: 'assets/ejercicios/press militar.jpg'
    },
    {
      id: 6,
      nombre: 'Jalón al pecho',
      grupoMuscular: 'Espalda',
      dificultad: 'Principiante',
      descripcion: 'Ejercicio para trabajar los dorsales.',
      favorito: false,
      fechaRegistro: '2026-10-23',
      imagen: 'assets/ejercicios/jalonalpecho.jpg'
    },
    {
      id: 7,
      nombre: 'Extensiones de tríceps',
      grupoMuscular: 'Brazos',
      dificultad: 'Principiante',
      descripcion: 'Fortalece los músculos del tríceps.',
      favorito: false,
      fechaRegistro: '2026-10-23',
      imagen: 'assets/ejercicios/extensiondetriceps.jpg'
    },
    {
      id: 8,
      nombre: 'Elevaciones laterales',
      grupoMuscular: 'Hombros',
      dificultad: 'Principiante',
      descripcion: 'Trabaja la parte lateral de los hombros.',
      favorito: false,
      fechaRegistro: '2026-10-23',
      imagen: 'assets/ejercicios/elevacioneslaterales.jpg'
    }
  ];

  nuevoEjercicio: Ejercicio = {
    id: 0,
    nombre: '',
    grupoMuscular: '',
    dificultad: 'Principiante',
    descripcion: '',
    favorito: false,
    fechaRegistro: new Date().toISOString().slice(0, 10),
    imagen: 'assets/ejercicios/pressbanca.jpg'
  };

  async eliminarEjercicio(id: number): Promise<void> {
    this.listaDeEjercicios = this.listaDeEjercicios.filter(
      ejercicio => ejercicio.id !== id
    );

    this.cdr.detectChanges();

    const toast = await this.toastController.create({
      message: '¡Ejercicio eliminado correctamente!',
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });

    await toast.present();
  }

  async agregarEjercicio(): Promise<void> {
    if (
      !this.nuevoEjercicio.nombre.trim() ||
      !this.nuevoEjercicio.grupoMuscular
    ) {
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirmar ejercicio',
      message: '¿Quieres guardar este ejercicio?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            this.limpiarFormulario();
          }
        },
        {
          text: 'Aceptar',
          role: 'confirm',
          handler: async () => {
            await this.guardarEjercicio();
          }
        }
      ]
    });

    await alert.present();
  }

  async guardarEjercicio(): Promise<void> {
    const imagenes: { [grupo: string]: string } = {
      'Pecho': 'assets/ejercicios/pressbanca.jpg',
      'Piernas': 'assets/ejercicios/sentadilla.jpg',
      'Brazos': 'assets/ejercicios/curlbiceps.jpg',
      'Espalda': 'assets/ejercicios/jalonalpecho.jpg',
      'Hombros': 'assets/ejercicios/press militar.jpg'
    };

    const ejercicio: Ejercicio = {
      ...this.nuevoEjercicio,
      id: Date.now(),
      imagen: imagenes[this.nuevoEjercicio.grupoMuscular] ||
        'assets/ejercicios/pressbanca.jpg'
    };

    this.listaDeEjercicios = [ejercicio, ...this.listaDeEjercicios];

    this.limpiarFormulario();
    this.cdr.detectChanges();

    await this.mostrarToast();
  }

  limpiarFormulario(): void {
    this.nuevoEjercicio = {
      id: 0,
      nombre: '',
      grupoMuscular: '',
      dificultad: 'Principiante',
      descripcion: '',
      favorito: false,
      fechaRegistro: new Date().toISOString().slice(0, 10),
      imagen: 'assets/ejercicios/pressbanca.jpg'
    };

    this.cdr.detectChanges();
  }

  async mostrarToast(): Promise<void> {
    const toast = await this.toastController.create({
      message: '¡Ejercicio añadido correctamente!',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: ['OK']
    });

    await toast.present();
  }

}
