import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContainerComponent } from './container/container.component';
import { EpkComponent } from './epk/epk.component';

const routes: Routes = [
  { path: '', component: ContainerComponent },
  { path: 'epk', component: EpkComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
