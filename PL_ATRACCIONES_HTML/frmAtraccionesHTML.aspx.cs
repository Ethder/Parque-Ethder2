using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Web.Services;
using DAL_ATRACCIONES_HTML.Atracciones;
using BLL_ATRACCIONES_HTML.Atracciones;

namespace PL_ATRACCIONES_HTML
{
    public partial class frmAtraccionesHTML : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        [WebMethod]
        public static string seleccionAtraccion(List<string> obj_Parametros_JS)
        {
            try
            {
                cls_Atracciones_DAL obj_Atracciones_DAL = new cls_Atracciones_DAL();

                string _mensaje = string.Empty;
                string Estado = string.Empty;
                string Disponibilidad = string.Empty;



                 
                obj_Atracciones_DAL.sNombre_atraccion = obj_Parametros_JS[0].ToString();
                obj_Atracciones_DAL.sTipo = obj_Parametros_JS[1].ToString();
                obj_Atracciones_DAL.sHorario = obj_Parametros_JS[2].ToString();
                obj_Atracciones_DAL.iCapacidad = Convert.ToInt32(obj_Parametros_JS[3].ToString());
                obj_Atracciones_DAL.iDuracion = Convert.ToInt32(obj_Parametros_JS[4].ToString());
                obj_Atracciones_DAL.bDisponibilidad = Convert.ToBoolean(obj_Parametros_JS[5].ToString());
                obj_Atracciones_DAL.bEstado = Convert.ToBoolean(obj_Parametros_JS[6].ToString());
                obj_Atracciones_DAL.iVelocidad = Convert.ToInt32(obj_Parametros_JS[7].ToString());
                if (obj_Atracciones_DAL.bEstado == false)
                {
                    Estado = "Abierta";
                }
                else
                {
                    Estado = "Cerrada";
                }

                if (obj_Atracciones_DAL.bDisponibilidad == true)
                {
                    Disponibilidad = "Fuera de servicio";
                }
                else
                {
                    Disponibilidad = "Funcionando";
                }


                _mensaje = "" +
                            "<table>" +
                            "<tr>" +
                            "<th>Atributos</th>" +
                            "<th>Valor</th>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Nombre de la Atraccion</td>" +
                            "<td>" + obj_Atracciones_DAL.sNombre_atraccion + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Tipo de Atraccion </td>" +
                            "<td>" + obj_Atracciones_DAL.sTipo + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Horario</td>" +
                            "<td>" + obj_Atracciones_DAL.sHorario + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Capacidad</td>" +
                            "<td>" + obj_Atracciones_DAL.iCapacidad.ToString() + " Personas" + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Duracion</td>" +
                            "<td>" + obj_Atracciones_DAL.iDuracion.ToString() + " minutos" + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Disponibilidad</td>" +
                            "<td>" + Disponibilidad + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>Estado</td>" +
                            "<td>" + Estado + "</td>" +
                            "</tr>" +
                            "<tr>" +
                            "</tbody>" +
                            "</table>";

                return _mensaje;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        [WebMethod]
        public static string accionarAtraccion(List<string> obj_Parametros_JS)
        {
            try
            {
                cls_Atracciones_DAL obj_Atracciones_DAL = new cls_Atracciones_DAL();
                cls_Atracciones_BLL obj_Atracciones_BLL = new cls_Atracciones_BLL();

                string _mensaje = string.Empty;
                string Estado = string.Empty;
                string Disponibilidad = string.Empty;



                obj_Atracciones_DAL.sNombre_atraccion = obj_Parametros_JS[1].ToString();
                obj_Atracciones_DAL.sTipo = obj_Parametros_JS[2].ToString();
                obj_Atracciones_DAL.sHorario = obj_Parametros_JS[3].ToString();
                obj_Atracciones_DAL.iCapacidad = Convert.ToInt32(obj_Parametros_JS[4].ToString());
                obj_Atracciones_DAL.iDuracion = Convert.ToInt32(obj_Parametros_JS[5].ToString());
                obj_Atracciones_DAL.bDisponibilidad = Convert.ToBoolean(obj_Parametros_JS[6].ToString());
                obj_Atracciones_DAL.bEstado = Convert.ToBoolean(obj_Parametros_JS[7].ToString());
                obj_Atracciones_DAL.iVelocidad = Convert.ToInt32(obj_Parametros_JS[8].ToString());

                if (obj_Parametros_JS[0] == "Iniciar")
                {
                    obj_Atracciones_BLL.IniciarAtraccion(ref obj_Atracciones_DAL);
                }
                else if (obj_Parametros_JS[0] == "Detener")
                {
                    obj_Atracciones_BLL.DetenerAtraccion(ref obj_Atracciones_DAL);
                }
                else if (obj_Parametros_JS[0] == "Abrir")
                {
                    obj_Atracciones_BLL.AbrirAtraccion(ref obj_Atracciones_DAL);
                }
                else if (obj_Parametros_JS[0] == "Cerrar")
                {
                    obj_Atracciones_BLL.CerrarAtraccion(ref obj_Atracciones_DAL);
                }
                else if (obj_Parametros_JS[0] == "Acelerar")
                {
                    obj_Atracciones_BLL.acelerarAtraccion(ref obj_Atracciones_DAL);
                }
                else
                {
                    obj_Atracciones_BLL.MantenimientoAtraccion(ref obj_Atracciones_DAL);
                }


                if (obj_Atracciones_DAL.bEstado == true)
                {
                    Estado = "Cerrada";
                }
                else
                {
                    Estado = "Abierta";
                }

                _mensaje = "" +
                            "<table>" +
                            "<tr>" +
                            "<th>Accion</th>" +
                            "<th>Tipo de atraccion</th>" +
                            "<th>Nombre de atraccion</th>" +
                            "<th>Estado</th>" +
                            "<th>Acelerar</th>" +
                            "</tr>" +
                            "<tr>" +
                            "<td>" + obj_Parametros_JS[0].ToString() + "</td>" +
                            "<td>" + obj_Atracciones_DAL.sTipo.ToString() + "</td>" +
                            "<td>" + obj_Atracciones_DAL.sNombre_atraccion.ToString() + "</td>" +
                            "<td>" + Estado + "</td>" +
                            "<td>" + obj_Atracciones_DAL.iVelocidad.ToString() + "</td>" +
                            "</tr>" +
                            "</table>";
                _mensaje = _mensaje + "<SPLITER>" +
                             obj_Atracciones_DAL.iVelocidad+ "<SPLITER>";

                return _mensaje;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }
}

