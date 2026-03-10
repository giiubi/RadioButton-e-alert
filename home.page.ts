import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {}

  valorOriginal='';
  valorFinal='';
  desconto='';
  descontoValor='';
  alerta = ['OK'];

  calcular(){
    if(this.desconto=='vista'){
      this.descontoValor=(parseFloat(this.valorOriginal)*0.05).toFixed(2);
      this.valorFinal=(parseFloat(this.valorOriginal)-parseFloat(this.descontoValor)).toFixed(2);
    }
    else if(this.desconto=='credito'){
      this.descontoValor='0';
      this.valorFinal=this.valorOriginal;
    }
    else{
      this.descontoValor=(parseFloat(this.valorOriginal)*0.15).toFixed(2);
      this.valorFinal=(parseFloat(this.valorOriginal)-parseFloat(this.descontoValor)).toFixed(2);
    }
  }
}

