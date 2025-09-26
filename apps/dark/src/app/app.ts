import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { interval, Observable, Observer, Subscriber } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterModule, CommonModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  contador = 0;

  readonly changeDetection = inject(ChangeDetectorRef);

  readonly contador$ = interval(1000);

  readonly observer: Observer<any> = {
    next: (value) => console.log(`Siguiente ${value}`),
    error: (value) => console.log(`❌❌ Error ${value}❌❌`),
    complete: () => console.log('✅✅ Observable completado✅✅ '),
  };

  readonly obs$ = new Observable<string>((subs) => {
    subs.next('hola');
    subs.next('mundo');
    subs.next('Hola');
    subs.next('Mundo');

    subs.complete();

    subs.next('Hola');
    subs.next('Mundo');
  });

  metodoCambiar() {
    console.log('hola');
    return 45;
  }

  messaje() {
    console.log('hola');
    return 45;
  }

  count$ = new Observable<number>((subcriber => {
      let cont = 0;

      const count = setInterval(()=>{
        cont= cont + 1;
        subcriber.next(cont);
        console.log(cont);
      }, 1000);

      setInterval( () => {
        subcriber.complete();
      }, 10000)

      return() => {
        clearInterval(count);
        console.log("intervalo eliminado");
      }
    })
  );

  // count = 0;

  // interval = setInterval(() => {
  //   this.count++;
  //   subscriber.next;
  // });
  // constructor(){
  //   setInterval( () => {
  //     this.contador++
  //     console.log(this.contador);
  //   }, 1000)

  // setInterval(() =>{
  //   this.changeDetection.detectChanges()
  // }, 1000)

  // setInterval(() =>{
  //   this.changeDetection.detach()
  // }, 5000)
  // }
}
