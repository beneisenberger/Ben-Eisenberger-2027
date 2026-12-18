import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

export default function bootstrap() {
    return platformBrowserDynamic().bootstrapModule(AppModule);
}
