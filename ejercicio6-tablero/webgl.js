var gl;
var shaderProgram;






var mMatrix = mat4.create();

var mMatrixPilha=[];

var vMatrix = mat4.create();
var pMatrix = mat4.create();

rPiramide=0;
rCubo=0;
$(function()
{
iniciaWebGL();
});


function iniciaWebGL()
{
 
  var canvas=$('#canvas-webgl')[0];
  iniciarGL(canvas);
  iniciarShaders();
 
 

  iniciarBuffers();

  iniciarAmbiente();
 // desenharCena();
  tick();
}
function tick()
{
  requestAnimFrame(tick);
  desenharCena();
  animar();
}

function iniciarGL(canvas)
{
  try
  {
    gl=canvas.getContext("webgl")||canvas.getContext("experimental-webgl");
    gl.viewportWidth=canvas.width;
    gl.viewportHeight=canvas.height;
  }
  catch(e)
  {
    if(!gl)
       alert("Nāo pode inicializar WebGL, desculpe");
  }
}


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
	alert("Nao pode inicializar shaders");
      }
      
      gl.useProgram(shaderProgram);
      

      shaderProgram.vertexPositionAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
      gl.enableVertexAttribArray(shaderProgram.vertexPositionAttribute);

shaderProgram.vertexColorAttribute=gl.getAttribLocation(shaderProgram,"aVertexColor");
gl.enableVertexAttribArray(shaderProgram.vertexColorAttribute);

      shaderProgram.pMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uPMatrix");
      shaderProgram.vMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uVMatrix");
      shaderProgram.mMatrixUniform = gl.getUniformLocation(shaderProgram, 
		    "uMMatrix");
      
      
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
//===================================================================================
var pecasVertexPositionBuffer=[];
var pecasVertexColorBuffer=[];
var pecasVertexIndexBuffer=[];

 var peca={};
            


//var indexPeca;//0,1,2,...,32 pecas do xadrez
    function iniciarBuffers()
    {


//CARREGAR PECA

         loadObject('B13');
		
 

}


//============================================================================================

function iniciarAmbiente()
{
  gl.clearColor(0.5, 0.0, 0.5, 1.0);
  gl.enable(gl.DEPTH_TEST);
}

function desenharCena()
{

gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
mat4.perspective(45,gl.viewportWidth/gl.viewportHeight,0.1,100.0,pMatrix)
mat4.identity(mMatrix);
mat4.identity(vMatrix);
mat4.translate(mMatrix,[-1.5,0.0,-7.0]);

		
//=================================================================================
	    pecasVertexPositionBuffer[0]=gl.createBuffer();
	    gl.bindBuffer(gl.ARRAY_BUFFER,pecasVertexPositionBuffer[0]);
	    
	    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(peca.verts),gl.STATIC_DRAW);
	    pecasVertexPositionBuffer[0].itemSize=3;
	    pecasVertexPositionBuffer[0].numItems=peca.verts.length/3;
	 		

	    pecasVertexIndexBuffer[0]=gl.createBuffer();
	    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,pecasVertexIndexBuffer[0]);
	    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(peca.indices),gl.STATIC_DRAW );
	   
	    pecasVertexIndexBuffer[0].itemSize=1;
	    pecasVertexIndexBuffer[0].numItems=peca.indices.length;

            //alert(peca.cor.length/4);
            //alert(pecasVertexPositionBuffer[indexPeca].numItems);
	    pecasVertexColorBuffer[0]=gl.createBuffer();
	    gl.bindBuffer(gl.ARRAY_BUFFER,pecasVertexColorBuffer[0]);

	   // var cores=[];
	    //for(var i=0;i<pecasVertexPositionBuffer[indexPeca].numItems;i++){
	//	cores=cores.concat(tipoCor);
	  //  }

	    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(peca.cor),gl.STATIC_DRAW);
	    pecasVertexColorBuffer[0].itemSize=4;
	    pecasVertexColorBuffer[0].numItems=pecasVertexPositionBuffer[0].numItems;
 //=======================================================================================

mPushMatrix();
mat4.rotate(mMatrix,degToRad(rCubo),[1,1,1]);

gl.bindBuffer(gl.ARRAY_BUFFER,pecasVertexPositionBuffer[0]);
gl.vertexAttribPointer(shaderProgram.vertexPositionAttribute,pecasVertexPositionBuffer[0].itemSize,gl.FLOAT,false,0,0);

gl.bindBuffer(gl.ARRAY_BUFFER,pecasVertexColorBuffer[0]);
gl.vertexAttribPointer(shaderProgram.vertexColorAttribute,pecasVertexColorBuffer[0].itemSize,gl.FLOAT,false,0,0);

gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,pecasVertexIndexBuffer[0]);
setMatrixUniforms();
gl.drawElements(gl.TRIANGLES,pecasVertexIndexBuffer[0].numItems,gl.UNSIGNED_SHORT,0);

mPopMatrix();
//=================================================================================================    
}


function setMatrixUniforms()
{
  gl.uniformMatrix4fv(shaderProgram.pMatrixUniform, 
		      false, pMatrix);
  gl.uniformMatrix4fv(shaderProgram.vMatrixUniform, 
		      false, vMatrix);
  gl.uniformMatrix4fv(shaderProgram.mMatrixUniform, 
		      false, mMatrix);
}
var ultimo=0;
function animar()
{
  var agora=new Date().getTime();
  if(ultimo!=0)
  {
    var diferenca=agora-ultimo;
    
    rCubo+=((75*diferenca)/1000.0)%360.0;
  }
  ultimo=agora;
}
function mPushMatrix(){
  var copy=mat4.create();
  mat4.set(mMatrix,copy);
  mMatrixPilha.push(copy);

}
function mPopMatrix()
{
  if(mMatrixPilha.length==0){
     throw "invalid popMatrix!";
  }
  mMatrix=mMatrixPilha.pop();

}
function degToRad(graus){
   return graus*Math.PI/180;
}
