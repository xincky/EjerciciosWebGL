// Iniciar o ambiente quando a página for 
	//{ ---- DEFINICAO DAS VARIAVEIS GLOBAIS
    var arMov=[]; //Movimentos pecas
	var numMov = 0;  //Numero do movimento atual da jogada
	var leuArquivoPgn = false;
	var terminouJogada = true; //Garante quando que se pode ler o proxiom passo da jogada 
	var testeInd;  //devolve  os indices das peças chamadas
	var testeCor;  //devolve  as cores das peças chamadas
	var testeVert; //devolve  os vertices das peças chamadas
	var testeNormal;  //devolve  as normais das peças chamadas
      
	var mMatrix = mat4.create();
	var mPecaMatrix = mat4.create();
	var vMatrix = mat4.create();
	var pMatrix = mat4.create();
	var normalMatrix = mat4.create();

	var ModelVertexPositionBuffer;
	var ModelVertexColorBuffer;
	var ModelVertexIndexBuffer;
	var ModelVertexNormalBuffer
	
	var LinesVertexPositionBuffer;
	var LinesVertexColorBuffer; 
	
	var PecaVertexPositionBuffer;
	var PecaVertexColorBuffer;
	
	var vertices;   //vertices do tabuleiro
	var vertexIndex;  //indices do tabuleiro
	var colorArray;   //cores do tabuleiro
	var normalArray;  //normais do tabuleiro
	
	var linesVertices;
	var linesColor;
	
	var pecaNum = -1;
	var pecaVertices;
	var pecaColor;
	var pecaPosOld;
	var pecaPos;
	var pecaPosicaoNoFinalDoMov = 0; //Guarda a posicao da peca para ser armazenada na lista no final do processo de movimento
    //var peca = {};    //Objeto que guarda os arrays de vertices, cor e index das chamadas loadObject
	var listPosicoesIniciais; //Array com as posicoes iniciais das pecas no tabuleiro
	var listPosicoesAtuais;   //Array com as posicoes atuais das pecas no tabuleiro
	var listNomesPosicoesTabuleiro; // Array com os nomes de cada posicao do tabuleiro
	var listPecasVivas;   //Array indicando se as peças estao vivas "1" ou mortas "0";
	
	var tabuleiroLista;
	var moduloVetorVelocidadeHorizontal;
	var moduloVetorVelocidadeVertical;
	var passoVetorVelocidadeHorizontal;
	var passoVetorVelocidadeVertical;
	var vetorVelocidadeHorizontalNormalizado;
	var vetorVelocidadeVerticalNormalizado;
	var alturaDaBasePeca;              //Altura que a base da peça se encontra a cada iteração
	var alturaZ;                       //Altura limite para o ponto de contato da peça
	var transladouHorizontalmente = false;   //Flag que indica se a peça já subiu o máximo ou nao.
	var etapaMovimento = 0;
	var TesteVerticesObj = [];
	
	var X = 0.0;
	var Y = 0.0;
	var oldX = 0.0;
	var oldY = 0.0;
	var saveCoords = false;
	var PausePressed = false;
	var vetZoom = [0.0, 0.0, -8.5];
	
 	var theta = 0.0;  //Angulo em torno de Y
	var fatorTheta = 0.0;   //Fator que indica o quanto a camera vai girar em theta
	var phi = 0.0;    //Angulo em torno de X
	var fatorPhi = 0.0;   //Fator que indica o quanto a camera vai girar em phi
	var t = 0.0; //tempo
	var tLoc;
	
	//===== Definição das variáveis de iluminação =====
	//var diffuse0 = vec4(1.0, 0.0, 0.0, 1.0);
	//var ambient0 = vec4(1.0, 0.0, 0.0, 1.0);
	//var specular0 = vec4(1.0, 0.0, 0.0, 1.0);
	//var light0_pos = vec4(1.0, 2.0, 3.0, 1.0);
	
	//var materialAmbient = vec4(1.0, 0.0, 1.0, 1.0);
	//var materialDiffuse = vec4(1.0, 0.8, 0.0, 1.0);
	//var materialSpecular = vec4(1.0, 0.8, 0.0, 1.0);
	//var materialShininess = 100.0;
	//=================================================
	
	var id; // id do setInterval para guardar os fatores de phi e theta
	
	var intervalo = 50; //ms
	
	
	
	
      $(function(){
		iniciaWebGL();
      });
	  
	function iniciaWebGL(){
      var canvas = $('#canvas-webgl')[0];
	  canvas.addEventListener("mousedown", doMouseDown, false);
      iniciarGL(canvas); // Definir como um canvas 3D
      iniciarShaders();  // Obter e processar os Shaders
      iniciarBuffers();  // Enviar o triângulo e quadrado na GPU
      iniciarAmbiente(); // Definir background e cor do objeto
      desenharCena();    // Usar os itens anteriores e desenhar
	  
	  //window.setInterval(desenharCena, 20);
	  window.setInterval(JogadaMove, intervalo);
	  
    }
	
	function moveCamera(){
		saveCoords = true;
	}
	
	function intervalTrigger(){ 
		return window.setInterval(moveCamera, 250); 
	}
	
	 function iniciarGL(canvas){
      try
      {
		
		 gl = canvas.getContext("webgl") || 
	     canvas.getContext("experimental-webgl");
		 gl.viewportWidth = canvas.width;
		 gl.viewportHeight = canvas.height;
		 
      }
      catch(e)
      {
	if(!gl)
	  alert("Não pode inicializar WebGL, desculpe");
      }
    }
	
	function iniciarBuffers(){
		//Buffer of the Octahedron
		ModelVertexPositionBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexPositionBuffer);
		MontaMalha();
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
		ModelVertexPositionBuffer.itemSize = 3;
		ModelVertexPositionBuffer.numItems = vertices.length/3;
		
		//Buffer de cor das superficies
		ModelVertexColorBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexColorBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colorArray), gl.STATIC_DRAW);
		ModelVertexColorBuffer.itemSize = 4;
		ModelVertexColorBuffer.numItems = colorArray.length/4;
		
		//Buffer das Normais		
		ModelVertexNormalBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexNormalBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normalArray), gl.STATIC_DRAW);
		ModelVertexNormalBuffer.itemSize = 3;
		ModelVertexNormalBuffer.numItems = normalArray.length/3;
		
		
		tLoc = gl.getUniformLocation( shaderProgram, "temp" );
	}
	
	
	function iniciarAmbiente()
	{
		gl.clearColor(0.0, 0.0, 0.0, 1.0);
		gl.enable(gl.DEPTH_TEST);
		
	}
	
	function desenharCena()
	{
		var ctx = $('#canvas-webgl')[0];
		ctx.width = window.innerWidth;
		ctx.height = window.innerHeight;
		gl = ctx.getContext("webgl") || 
	    ctx.getContext("experimental-webgl");
		
		gl.viewport(0, 0, ctx.width, ctx.height);
		
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
		//mat4.ortho(0, 800, 0, 600, 0.1, 100.0, pMatrix);
		mat4.perspective(45, ctx.clientWidth/ctx.clientHeight, 0.1, 100.0, pMatrix);
		mat4.translate(pMatrix, vetZoom);
		mat4.identity(mMatrix);
		mat4.identity(vMatrix);
		mat4.identity(mPecaMatrix);
		
		t += 0.02;
		//gl.uniform1f( tLoc, t);
		gl.uniform1f( tLoc, t );
		var deltaAng = 0.02;
		theta += deltaAng*fatorTheta;
		phi += deltaAng*fatorPhi;
		//Translate both movement matrices of the points
		mat4.rotate(mMatrix, theta, [0.0, 1.0, 0.0]);
		mat4.rotate(mMatrix, phi, [1.0, 0.0, 0.0]);
		
		
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexPositionBuffer);
		gl.vertexAttribPointer(shaderProgram.vertexPositionAttribute, ModelVertexPositionBuffer.itemSize, gl.FLOAT, false, 0, 0);
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexColorBuffer);
		gl.vertexAttribPointer(shaderProgram.vertexColorAttribute, ModelVertexColorBuffer.itemSize, gl.FLOAT, false, 0, 0);
		gl.bindBuffer(gl.ARRAY_BUFFER, ModelVertexNormalBuffer);
		gl.vertexAttribPointer(shaderProgram.vertexNormalAttribute, ModelVertexNormalBuffer.itemSize, gl.FLOAT, false, 0, 0)
		setMatrixUniforms();
		gl.drawArrays(gl.TRIANGLES, 0, ModelVertexPositionBuffer.numItems);
		
		//========== RENDERIZA AS PECAS
		var fator = 0.9;  //Fator de escala das peças
		var escala = [fator, fator, fator];
		
	
		//====================== TERMINO DO DESENHO DAS PEÇAS
		
		//var text = document.getElementById('texto');
		//text.innerHTML = "normalBuffer: " + ModelVertexNormalBuffer.numItems.toString();
		//var text2 = document.getElementById('texto2');
		//text2.innerHTML = "colorbuffer: " + ModelVertexColorBuffer.numItems.toString();
		
	
		window.requestAnimFrame(desenharCena);
		
	}

	function setMatrixUniforms(square)
	{
		gl.uniformMatrix4fv(shaderProgram.mMatrixUniform, 
			false, mMatrix);
		gl.uniformMatrix4fv(shaderProgram.mPecaMatrixUniform, 
			false, mPecaMatrix);
		gl.uniformMatrix4fv(shaderProgram.vMatrixUniform, 
			false, vMatrix);
		gl.uniformMatrix4fv(shaderProgram.pMatrixUniform, 
			false, pMatrix);
			
		
		//var normalMatrix1 = mMatrix*mPecaMatrix;	
		//var normalMatrixInv = normalMatrix.inverse();
		//normalMatrix = normalMatrixInv.transpose();
		//gl.uniformMatrix4fv(shaderProgram.pMatrixUniform, 
			//false, mMatrix);
	}

	//------------------------------------------------------------------
	//------------------------------------------------------------------
	//================ Inicia Shaders ==========================
	function iniciarShaders()
    {
      var vertexShader = getShader(gl, "#shader-vs");
      var fragmentShader = getShader(gl, "#shader-fs");
      
      shaderProgram = gl.createProgram();
      gl.attachShader(shaderProgram, vertexShader);
      gl.attachShader(shaderProgram, fragmentShader);
      gl.linkProgram(shaderProgram);
      
      if(!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS))
      {
			alert("Não pode inicializar shaders");
      }
      
      gl.useProgram(shaderProgram);
      
      shaderProgram.vertexPositionAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
      gl.enableVertexAttribArray(shaderProgram.vertexPositionAttribute);
	  
	  shaderProgram.vertexColorAttribute = gl.getAttribLocation(shaderProgram, "aVertexColor");
	  gl.enableVertexAttribArray(shaderProgram.vertexColorAttribute);
	  
	  shaderProgram.vertexNormalAttribute = gl.getAttribLocation(shaderProgram, "aVertexNormal");
	  gl.enableVertexAttribArray(shaderProgram.vertexNormalAttribute);
      
      shaderProgram.pMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uPMatrix");
      shaderProgram.vMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uVMatrix");
      shaderProgram.mMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uMMatrix");
	  shaderProgram.mPecaMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uMPecaMatrix");
	  //shaderProgram.normalMatrix = gl.getUniformLocation(shaderProgram, 
	  //    "uNormalMatrix");
		
    }
    
    function getShader(gl, id)
    {
		var shaderScript = $(id)[0];
		if(!shaderScript) 
		{
			return null;
		}
      
		var str = "";
		var k = shaderScript.firstChild;
		while(k)
		{
			if(k.nodeType == 3)
				str += k.textContent;
				k = k.nextSibling;
		}
      
		var shader;
		if(shaderScript.type == "x-shader/x-fragment")
		{
			shader = gl.createShader(gl.FRAGMENT_SHADER);
		}
		else if(shaderScript.type == "x-shader/x-vertex")
		{
			shader = gl.createShader(gl.VERTEX_SHADER);
		}
		else
		{
			return null;
		}
      
		gl.shaderSource(shader, str);
		gl.compileShader(shader);
      
		if(!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
		{
			alert(gl.getShaderInfoLog(shader));
			return null;
		}
      
		return shader;
    }
	
	function doMouseDown(e){
		var canvas1 = $('#canvas-webgl')[0];
		canvas1.addEventListener("mousemove", doMouseMove, false);
		canvas1.addEventListener("mouseup", doMouseUp, false);
		var X = e.pageX - 8;
		var Y = e.pageY - 8;
		oldX = X;
		oldY = Y;
		
		id = intervalTrigger();
		
	}	
	function doMouseMove(evt){
		//var canv = document.getElementById('canvas-webgl');
		//var mousePos = getMousePos(canvas, evt);
		var X = evt.pageX - 8;
		var Y = evt.pageY - 8;
		
		if(saveCoords == true){
			var delX = X - oldX;
			var delY = Y - oldY;
			var mod = 0.0;
			if(delX != 0.0 || delY != 0.0){
				mod = Math.sqrt(delX*delX + delY*delY);
				fatorTheta = delX/mod;
				fatorPhi = delY/mod;
			}
			else{
				fatorTheta = 0.0;
				fatorPhi = 0.0;
			}
		
			oldX = X;
			oldY = Y;
		
			//var text = document.getElementById('texto');
			//text.innerHTML = "deltaX: " + delX.toString();
			//var text2 = document.getElementById('texto2');
			//text2.innerHTML = "lista: " + tabuleiroLista.toString();
			saveCoords = false;
		}
		
	}
	function doMouseUp(){
		var canvas1 = $('#canvas-webgl')[0];
		canvas1.removeEventListener("mousemove", doMouseMove);
		window.clearInterval(id);
		fatorTheta = 0.0;
		fatorPhi = 0.0;
	}
	
	function ChamaArquivoPecas(cod){
		loadObject(cod);
	}
	
	