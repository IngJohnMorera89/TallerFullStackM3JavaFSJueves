import { Component, OnInit, inject, signal } from '@angular/core';
import { AlquileresService, EstadoAlquiler } from '../../services/alquileres.service';

@Component({
  selector: 'app-alquileres',
  standalone: true,
  templateUrl: './alquileres.html',
  styleUrl: './alquileres.css',
})
export class Alquileres implements OnInit {
  protected readonly alquileresService = inject(AlquileresService);
  protected readonly estadoSeleccionado = signal<EstadoAlquiler | ''>('');

  ngOnInit(): void {
    this.alquileresService.cargarTodos();
  }

  protected onFiltroChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const estado = select.value as EstadoAlquiler | '';
    this.estadoSeleccionado.set(estado);
    this.alquileresService.cargarTodos(estado || undefined);
  }

  protected entregar(alquiler: any): void {
    this.alquileresService.entregar(alquiler);
  }

  protected devolver(alquiler: any): void {
    this.alquileresService.devolver(alquiler);
  }

  protected pesos(valor: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(valor ?? 0);
  }
}

