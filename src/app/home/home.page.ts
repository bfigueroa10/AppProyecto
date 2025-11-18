import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardContent,
  IonIcon,
  IonLabel,
  IonItem,
  IonButtons,
  IonButton
} from '@ionic/angular/standalone';



import { DatePipe, NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardContent,
    IonIcon,
    IonLabel,
    IonItem,
    IonButtons,
    IonButton,
    NgFor,
    DatePipe,
  ],
})



export class HomePage {

  todoList = [
    {
      itemName: 'Programado',
      itemDate: new Date(2022, 2, 11),
      itemPriority: 'Alta',
      itemCategory: 'Proyecto'
    },
    {
      itemName: 'Diseñado',
      itemDate: new Date(2022, 2, 25),
      itemPriority: 'Baja',
      itemCategory: 'Diseño'
    },
    {
      itemName: 'Comprando',
      itemDate: new Date(2022, 2, 28),
      itemPriority: 'Intermedia',
      itemCategory: 'Proyecto'
    }
  ];

  today: number = Date.now();

  constructor() {}
}
