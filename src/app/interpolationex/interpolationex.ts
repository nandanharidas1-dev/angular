import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolationex',
  imports: [],
  templateUrl: './interpolationex.html',
  styleUrl: './interpolationex.css',
})
export class Interpolationex {
  name='nandan'

  a=10
  b=10
  sum=this.a+this.b
  person={
    name:'nandan',
    email:'nandanharidas1@gmail.com',
    college:'college of engineering and management punnapra'
  }

}
