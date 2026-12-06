// =====================================================================
// EJERCICIO 6: CAMBIO DE COLORES DEL TABLERO
// Colores originales:
//   borde          = [172/255, 118/255, 79/255, 1.0]  (madera)
//   casilla oscura = [0.4157, 0.3176, 0.1686, 1.0]    (marrón)
//   casilla clara  = [0.9255, 0.8902, 0.7569, 1.0]    (crema)
// Colores nuevos (RGBA, valores de 0 a 1):
var COLOR_BORDE           = [0.35, 0.35, 0.42, 1.0];   // gris
var COLOR_CASILLA_OSCURA  = [0.20, 0.40, 0.70, 1.0];   // azul
var COLOR_CASILLA_CLARA   = [0.92, 0.95, 1.00, 1.0];   // blanco azulado

// Repite un color RGBA n veces (uno por cada vértice)
function repetirColor(color, n)
{
	var resultado = [];
	for (var i = 0; i < n; i++)
		resultado = resultado.concat(color);
	return resultado;
}
// =====================================================================

function MontaMalha(){
		vertices = [];
		vertexIndex = [];
		colorArray = [];
		normalArray = [];
		
		linesVertices = [];
		linesColor = [];
		
		pecaVertices = [];
		pecaColor = [];
		
		tabuleiroLista = [];
		
		var nLinQuad = 10; //Numero de linhas de quadrados
		var nColQuad = 10; //Numero de colunas de quadrados
		
		var width = 5.0;
		var height = 5.0;
		
		//area de jogo
		var dx = width/nColQuad;
		var dy = height/nLinQuad;
		
		//=============== Montar o tabuleiro
		var darkSloth = true;
		for(var i=0; i<nLinQuad; i++){ //i é o numero da linha de quadrados em que o loop estah
			if(i > 1){
				if(darkSloth == false)
					darkSloth = true;
				else
					darkSloth = false;
			}
			for(var j=0; j<nColQuad; j++){
				var vert1 = [(j+1)*dx - width/2.0, i*dy - width/2.0, 0.0];
				var vert2 = [(j+1)*dx - width/2.0, (i+1)*dy - width/2.0, 0.0];
				var vert3 = [j*dx - width/2.0, (i+1)*dy - width/2.0, 0.0];
				var vert4 = [j*dx - width/2.0, i*dy - width/2.0, 0.0];
				//Triangulo 1
				vertices = vertices.concat(vert1);
				vertices = vertices.concat(vert2);
				vertices = vertices.concat(vert4);
				//Triangulo 2
				vertices = vertices.concat(vert2);
				vertices = vertices.concat(vert3);
				vertices = vertices.concat(vert4);
				
				//Define as cores
				if( i == 0 || i == nLinQuad - 1 || j == 0 || j == nColQuad - 1){
					var cores = repetirColor(COLOR_BORDE, 6);   // CAMBIO: color del borde
					colorArray = colorArray.concat(cores);
				}
				else{
						if(darkSloth == true){
							//Cor da casa mais escura
							var cores = repetirColor(COLOR_CASILLA_OSCURA, 6);   // CAMBIO: casilla oscura
							colorArray = colorArray.concat(cores);
							darkSloth = false;
						}
						else{
							//Cor da casa mais clara
							var cores = repetirColor(COLOR_CASILLA_CLARA, 6);   // CAMBIO: casilla clara
							colorArray = colorArray.concat(cores);
							darkSloth = true;
						}
					//Guarda as coordenadas dos pontos médios das casas 
					var ptoContato = [(vert4[0] + vert2[0])/2.0, (vert4[1] + vert2[1])/2.0, (vert4[2] + vert2[2])/2.0 ];
					//tabuleiroLista = montaTabelaPosicoesTabuleiro(tabuleiroLista, i, j, ptoContato);
					tabuleiroLista.push(ptoContato[0].toString() + "|" +
										ptoContato[1].toString() + "|" +
										ptoContato[2].toString() );
				}
				
				//Normais das casas do tabuleiro e da moldura
				var normais = [ 0.0, 0.0, 1.0,
								0.0, 0.0, 1.0,
								0.0, 0.0, 1.0,
								0.0, 0.0, 1.0,
								0.0, 0.0, 1.0,
								0.0, 0.0, 1.0 ];
				normalArray = normalArray.concat(normais);
			}
		}
		
		//============= Monta as paredes da moldura
		//Vertices das Paredes
		var vert1 = [-width/2.0, -width/2.0, 0.0];
		var vert2 = [width/2.0, -width/2.0, 0.0];
		var vert3 = [width/2.0, width/2.0, 0.0];
		var vert4 = [-width/2.0, width/2.0, 0.0];
		var vert5 = [-width/2.0, -width/2.0, -0.5];
		var vert6 = [width/2.0, -width/2.0, -0.5];
		var vert7 = [width/2.0, width/2.0, -0.5];
		var vert8 = [-width/2.0, width/2.0, -0.5];
		
		var normals = [];
		
		//parede direita
		vertices = vertices.concat(vert3);
		vertices = vertices.concat(vert2);
		vertices = vertices.concat(vert6);
		
		vertices = vertices.concat(vert7);
		vertices = vertices.concat(vert3);
		vertices = vertices.concat(vert6);
		
		normals = [ 1.0, 0.0, 0.0,
					1.0, 0.0, 0.0,
					1.0, 0.0, 0.0,
					1.0, 0.0, 0.0,
					1.0, 0.0, 0.0,
					1.0, 0.0, 0.0 ];
		normalArray = normalArray.concat(normals);
		
		//parede esquerda
		vertices = vertices.concat(vert5);
		vertices = vertices.concat(vert1);
		vertices = vertices.concat(vert4);
		
		vertices = vertices.concat(vert4);
		vertices = vertices.concat(vert8);
		vertices = vertices.concat(vert5);
		
		normals = [ -1.0, 0.0, 0.0,
					-1.0, 0.0, 0.0,
					-1.0, 0.0, 0.0,
					-1.0, 0.0, 0.0,
					-1.0, 0.0, 0.0,
					-1.0, 0.0, 0.0 ];
		normalArray = normalArray.concat(normals);
		
		//parede superior
		vertices = vertices.concat(vert7);
		vertices = vertices.concat(vert8);
		vertices = vertices.concat(vert4);
		
		vertices = vertices.concat(vert4);
		vertices = vertices.concat(vert3);
		vertices = vertices.concat(vert7);
		
		normals = [ 0.0, 1.0, 0.0,
					0.0, 1.0, 0.0,
					0.0, 1.0, 0.0,
					0.0, 1.0, 0.0,
					0.0, 1.0, 0.0,
					0.0, 1.0, 0.0 ];
		normalArray = normalArray.concat(normals);
		
		//parede inferior
		vertices = vertices.concat(vert2);
		vertices = vertices.concat(vert1);
		vertices = vertices.concat(vert6);
		
		vertices = vertices.concat(vert1);
		vertices = vertices.concat(vert5);
		vertices = vertices.concat(vert6);
		
		normals = [ 0.0, -1.0, 0.0,
					0.0, -1.0, 0.0,
					0.0, -1.0, 0.0,
					0.0, -1.0, 0.0,
					0.0, -1.0, 0.0,
					0.0, -1.0, 0.0 ];
		normalArray = normalArray.concat(normals);
		
		//tampa
		vertices = vertices.concat(vert5);
		vertices = vertices.concat(vert8);
		vertices = vertices.concat(vert7);
		
		vertices = vertices.concat(vert6);
		vertices = vertices.concat(vert5);
		vertices = vertices.concat(vert7);
		
		normals = [ 0.0, 0.0, -1.0,
					0.0, 0.0, -1.0,
					0.0, 0.0, -1.0,
					0.0, 0.0, -1.0,
					0.0, 0.0, -1.0,
					0.0, 0.0, -1.0 ];
		normalArray = normalArray.concat(normals);
		
		//cores das paredes
		for(var k=0; k<30; k++)
			colorArray = colorArray.concat(COLOR_BORDE);   // CAMBIO: paredes del borde
		
		//==========================================================
		
		
	}