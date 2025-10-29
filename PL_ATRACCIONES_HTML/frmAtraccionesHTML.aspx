<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="frmAtraccionesHTML.aspx.cs" Inherits="PL_ATRACCIONES_HTML.frmAtraccionesHTML" %>

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Atracciones Ethder</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css">
  <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

  <link href="css/style.css" rel="stylesheet" />
  <script src="js/jquery.cookie.js"></script>
  <script src="js/Atracciones.js"></script>
  
     

  <style>
    .header {
      display: flex;
      align-items: center;
      padding: 10px;
      justify-content: space-evenly;
    }


    .title {
      font-size: 39px;
      font-weight: bold;
      color: #343a40;
      font-family: 'Bebas Neue', sans-serif;
    }

 
    .name-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between; 
      gap: 20px;
    }

    .name {
      flex: 1 1 calc(33% - 20px); 
      text-align: center;
    }


    .card-seller {
      background-color: #f8f9fa;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      margin: 10px;
      padding: 15px;
    }

    .mores {
      margin-top: 10px;
    }

  
    .top-banner {
      width: 100%;
      height: 400px; 
      background-image: url("img/parque.png");
      background-repeat: repeat; 
      background-size: auto; 
      background-position: center;
      display: block;
    }
  </style>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>

<body>


 <img src="img/parque.png"  alt="decorativo" class="top-banner">
      <div class="header">
    <div class="title">Diversiones Ethder</div>
  </div>

  <div class="list" style="margin-top: 50px;">
    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Montaña Rusa</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/montaña.png" alt="Montaña Rusa">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnMontana()"></i></div>
      </div>

      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Mnc</i></div>
      </div>
    </div>

    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Carros Chocones</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/carros.png" alt="Carros Chocones">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnChocones()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Mnc</i></div>
      </div>
    </div>

    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Rueda de la Fortuna</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/rueda.png" alt="Rueda de la Fortuna">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnRueda()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Mnc</i></div>
      </div>
    </div>
  </div>

  <div class="list" style="margin-top: 50px;">
    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Carrusel</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/Carrusel.png" alt="Carrusel">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnCarrusel()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Mnc</i></div>
      </div>
    </div>
    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Barco Pirata</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/Barco.png" alt="Barco Pirata">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnBarco()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Cerrado</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Mnc</i></div>
      </div>
    </div>
    <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Videojuegos</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/newgame1.png" alt="Videojuegos">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnVideo()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Elec</i></div>
      </div>
    </div>
        <div class="card-seller">
      <div class="basicInfo">
        <div class="title">
          <div class="name">Alimentos y Bebidas</div>
        </div>
        <div class="images">
          <div class="img">
            <div class="item">
              <img src="img/snacks.png" alt="Alimentos y Bebidas">
            </div>
          </div>
        </div>
        <div class="colors">
        <div class="ellipse" style="background:#161C73" onclick="javascript: btnColorOriginal()"></div>
        <div class="ellipse" style="background:#DB0F2A" onclick="javascript: btnColorRed()"></div>
        </div>
        <div class="addCard">
          <i class="fa-solid fa-rocket" onclick="javascript: btnSnacks()"></i></div>
      </div>
      <div class="mores">
        <div class="stars">
          <i class="fa-regular fa-calendar text-yellow"> Abierto</i>
        </div>
        <div class="price"><i class="fa-regular fa-star"> Alm</i></div>
      </div>
    </div>
  </div>
	<div class="header" style="margin-top:50px">
		<div class="title">Información de Atracciones</div>
	</div>
    <div class="list" style="margin-top:50px;">
        <div id="divTablaInfoAtracciones" style="width:50%">
        </div>
    </div>

	
	<div class="header" style="margin-top:50px">
		<div class="title">Acciones de las Atracciones</div>
	</div>
	<div class="list2" style="margin-top:50px;">

		<div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Iniciar</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/ini.png" onclick="javascript: btnIniciar()">
				</div>
			  </div>
			</div>
		  </div>
		</div>
        		<div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Detener</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/stop.png" onclick="javascript: btnDetener()">
				</div>
			  </div>
			</div>
		  </div>
		</div>
        		<div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Abrir</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/open.png" onclick="javascript: btnAbrir()">
				</div>
			  </div>
			</div>
		  </div>
		</div>
        		<div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Cerrar</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/close.png" onclick="javascript: btnCerrar()">
				</div>
			  </div>
			</div>
		  </div>
		</div>
        <div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Mantenimiento</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/manteni.png" onclick="javascript: btnMantenimiento()">
				</div>
			  </div>
			</div>
		  </div>
		</div>
        <div class="card-seller">
		  <div class="basicInfo">
			<div class="title">
				<div class="name">Acelerar</div>
			</div>
			<div class="images">
			  <div class="img2">
				<div class="">
				  <img src="img/acelerar.png" onclick="javascript: btnAcelerar()">
				</div>
			  </div>
			</div>
		  </div>
		</div>

	</div>

	<div class="header" style="margin-top:50px">
		<div class="title">Información de Estado de las Atracciones</div>
	</div>
    <div class="list" style="margin-top:50px;">
        <div id="divTablaEstadoAtracciones" style="width:50%">
        </div>
    </div>

</body>

</html>
