import { Routes } from '@angular/router';
    // import home
import { Inicio } from './pages/inicio/inicio';
    // import Nosotros
import { Especialistas } from './pages/Nosotros/especialistas/especialistas';
import { Filosofia } from './pages/Nosotros/filosofia/filosofia';
import { Tecnologia } from './pages/Nosotros/tecnologia/tecnologia';
    // import Servicios
import { MedicinaGeneral } from './pages/Servicios/medicina-general/medicina-general';
import { Especialidades } from './pages/Servicios/especialidades/especialidades';
import { RadIma } from './pages/Servicios/rad-ima/rad-ima';
import { TomaLab } from './pages/Servicios/toma-lab/toma-lab';
    // import contactos 
import { Contactos } from './pages/contactos/contactos';
    // import privacidad
import { Privacidad } from './pages/privacidad/privacidad';
import { pattern } from '@angular/forms/signals';
import { Component } from '@angular/core';

export const routes: Routes = [
    {path: '', redirectTo: '/inicio', pathMatch: 'full'},
    {path: 'inicio', component: Inicio},
    // rutas home
    { path: 'inicio', component: Inicio },
    // rutas Nosotros
    { path: 'nosotros/especialistas', component: Especialistas },  
    { path: 'nosotros/filosofia', component: Filosofia },
    { path: 'nosotros/tecnologia', component: Tecnologia },
    // rutas Servicios
    {path:'servicios/medicina-general', component: MedicinaGeneral},
    {path: 'servicios/especialidades', component: Especialidades},
    {path: 'servicios/rad-ima', component: RadIma},
    {path: 'servicios/toma-lab', component: TomaLab},
    // ruta contactos
    { path: 'contactos', component: Contactos },
    // ruta privacidad
    {path: 'privacidad', component: Privacidad}
];