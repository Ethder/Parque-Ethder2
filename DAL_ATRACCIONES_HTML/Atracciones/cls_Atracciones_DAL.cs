using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL_ATRACCIONES_HTML.Atracciones
{
    public class cls_Atracciones_DAL
    {
        #region Variables Privadas
        //• Nombre de la atracción
        //• Tipo de atracción(montaña rusa, carrusel, rueda de la fortuna)
        //• Capacidad de personas
        //• Duración del viaje
        //• Disponibilidad(operativa/fuera de servicio)
        //• Horario de operación
        private string _sNombre_atraccion, _sTipo, _sHorario;
        private int _iCapacidad, _iDuracion, _iVelocidad;//cree ivelocidad
        private bool _bDisponibilidad, _bEstado;
        #endregion

        #region Variables Publicas o constructores
        public string sNombre_atraccion { get => _sNombre_atraccion; set => _sNombre_atraccion = value; }
        public string sTipo { get => _sTipo; set => _sTipo = value; }
        public string sHorario { get => _sHorario; set => _sHorario = value; }
        public int iCapacidad { get => _iCapacidad; set => _iCapacidad = value; }
        public int iDuracion { get => _iDuracion; set => _iDuracion = value; }
        public bool bDisponibilidad { get => _bDisponibilidad; set => _bDisponibilidad = value; }
        public bool bEstado { get => _bEstado; set => _bEstado = value; }
        public int iVelocidad { get => _iVelocidad; set => _iVelocidad = value; }//se creo esto tambien


        #endregion
    }
}
