
import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonItem,
  IonLabel,
  IonCardContent,
  IonButton,
  IonIcon,
  IonImg,
  GestureController,
  Gesture
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { heart, heartOutline } from 'ionicons/icons';

import { Ejercicio } from '../../interfaces/ejercicio';

@Component({
  selector: 'app-ejercicio-item',
  templateUrl: './ejercicio-item.component.html',
  styleUrls: ['./ejercicio-item.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonItem,
    IonLabel,
    IonCardContent,
    IonButton,
    IonIcon,
    IonImg
  ]
})
export class EjercicioItemComponent implements AfterViewInit, OnDestroy {

  @Input() ejercicio: Ejercicio | undefined;

  @Output() eliminar = new EventEmitter<number>();

  @ViewChild('card', { read: ElementRef })
  card!: ElementRef<HTMLElement>;

  private gesto?: Gesture;

  constructor(private gestureCtrl: GestureController) {
    addIcons({ heart, heartOutline });
  }

  ngAfterViewInit(): void {
    this.gesto = this.gestureCtrl.create({
      el: this.card.nativeElement,
      gestureName: 'swipe-delete',
      threshold: 15,
      direction: 'x',

      onMove: ev => {
        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform =
            `translateX(${ev.deltaX}px)`;
        }
      },

      onEnd: ev => {
        const limite = this.card.nativeElement.offsetWidth * 0.4;

        this.card.nativeElement.style.transition =
          'transform 0.2s ease-out, opacity 0.2s ease-out';

        if (ev.deltaX < -limite && this.ejercicio) {
          const id = this.ejercicio.id;

          this.card.nativeElement.style.transform = 'translateX(-100%)';
          this.card.nativeElement.style.opacity = '0';

          setTimeout(() => {
            this.eliminar.emit(id);
          }, 200);

        } else {
          this.card.nativeElement.style.transform = 'translateX(0px)';
        }
      }
    });

    this.gesto.enable(true);
  }

  ngOnDestroy(): void {
    this.gesto?.destroy();
  }

  alternarFavorito(): void {
    if (this.ejercicio) {
      this.ejercicio.favorito = !this.ejercicio.favorito;
    }
  }
}
