<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Venta extends Model
{
    use HasFactory;

    protected $fillable = [
        'departamento_id',
        'cliente_id',
        'asesor_id',
        'monto_total',
        'comision_asesor',
        'fecha_venta',
        'metodo_pago',
        'estado', // pendiente, completada
        'observaciones'
    ];

    public function departamento()
    {
        return $this->belongsTo(Departamento::class);
    }

    public function cliente()
    {
        return $this->belongsTo(Cliente::class);
    }

    public function asesor()
    {
        return $this->belongsTo(Asesor::class);
    }
}