using DAL_ATRACCIONES_HTML.Atracciones;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BLL_ATRACCIONES_HTML.Atracciones
{
    public class cls_Atracciones_BLL
    {
        public void IniciarAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {



        }
        public void DetenerAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {
           


        }
        public void MantenimientoAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {
            

        }
        public void AbrirAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {
            obj_Atracciones_DAL.bEstado = false;

        }
        public void CerrarAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {
            obj_Atracciones_DAL.bEstado = true;

        }
        public void DisponibilidadAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)
        {
           

        }
        public void acelerarAtraccion(ref cls_Atracciones_DAL obj_Atracciones_DAL)//se creo esto tambien
        {
            obj_Atracciones_DAL.iVelocidad += 1; 
        }

    }
}
