<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Departamento extends Model
{
    use HasFactory;

    protected $fillable = [
        'nombre',
        'descripcion',
        'precio',
        'metros_cuadrados',
        'habitaciones',
        'baños',
        'estado', // disponible, reservado, vendido
        'ubicacion',
        'imagen_principal',
    ];

    public function cotizaciones()
    {
        return $this->hasMany(Cotizacion::class);
    }

    public function reservas()
    {
        return $this->hasMany(Reserva::class);
    }

    public function venta()
    {
        return $this->hasOne(Venta::class);
    }
}