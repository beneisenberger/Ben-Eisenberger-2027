import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgImageSliderModule } from 'ng-image-slider';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MaterialModule } from '../material.module';

import { AboutComponent } from '../about/about.component';
import { CodeComponent } from '../code/code.component';
import { ContactComponent } from '../contact/contact.component';
import { ContainerComponent } from '../container/container.component';
import { EpkComponent } from '../epk/epk.component';
import { EventsComponent } from '../events/events.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { MainComponent } from '../main/main.component';
import { MediaComponent } from '../media/media.component';
import { NewComponent } from '../new/new.component';

@NgModule({
  declarations: [
    HeaderComponent,
    MainComponent,
    AboutComponent,
    MediaComponent,
    ContactComponent,
    EventsComponent,
    FooterComponent,
    CodeComponent,
    ContainerComponent,
    NewComponent,
    EpkComponent
  ],
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    MaterialModule,
    NgImageSliderModule
  ],
  exports: [ContainerComponent]
})
export class ContainerModule { }
