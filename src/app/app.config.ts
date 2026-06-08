import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldService } from './__CORE/base';
import { TextField, TableField, ButtonField, ContainerField, SelectField } from './__CORE/fields';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAppInitializer((fieldService = inject(FieldService)) => {
      fieldService.components = [
        { name: 'text', component: TextField },
        { name: 'select', component: SelectField },
        { name: 'table', component: TableField },
        { name: 'button', component: ButtonField },
        { name: 'container', component: ContainerField },
      ];
    })
  ]
};
