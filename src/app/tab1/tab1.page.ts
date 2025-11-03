import { Component } from '@angular/core';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { AlertController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [ ExploreContainerComponent,CommonModule,IonicModule],
  standalone: true,
})
export class Tab1Page {
  constructor(private alertCtrl: AlertController) {}

   async showMessage() {
    const alert = await this.alertCtrl.create({
      header: 'Hello!',
      message: 'You just clicked your first Ionic button 🎉',
      buttons: ['OK'],
    });
    await alert.present();
  }
}
