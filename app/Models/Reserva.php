<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reserva extends Model
{
    use HasFactory;

    protected $fillable = [
        'cliente_id',
        'departamento_id',
        'monto_reserva',
        'fecha_inicio',
        'fecha_fin',
        'estado', // activa, cancelada, completada
        'observaciones'
    ];

    public function cliente()
    {
        return $this->belongsTo(Cliente::class);
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class);
    }
}