<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cotizacion extends Model
{
    use HasFactory;

    protected $fillable = [
        'cliente_id',
        'asesor_id',
        'departamento_id',
        'monto',
        'estado', // pendiente, aceptada, rechazada
        'fecha_expiracion',
        'observaciones'
    ];

    public function cliente()
    {
        return $this->belongsTo(Cliente::class);
    }

    public function asesor()
    {
        return $this->belongsTo(Asesor::class);
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class);
    }
}