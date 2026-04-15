import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
  nom : string = "Benlabbiji";
  prenom : string ='Fadoua';
  email :string ='fadouabenlabbiji@gmail.com';
  niveau : number =1;
}
