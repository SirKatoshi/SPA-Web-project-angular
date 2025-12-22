import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering()],
};

// main.server.ts импортит именно `config`
export const config: ApplicationConfig = mergeApplicationConfig(appConfig, serverConfig);

// на всякий случай (если где-то в проекте ждут это имя)
export const appConfigServer: ApplicationConfig = config;
