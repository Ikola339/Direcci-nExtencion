(function(Scratch) {
    'use strict';

    class Direccion {
        getInfo() {
            return {
                id: 'direccion',
                name: 'Dirección',
                color1: '#a5745b',
                color2: '#8a5f47',
                color3: '#6f4a33',
                blocks: [
                    {
                        opcode: 'direccionAleatoria',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'dirección aleatoria'
                    },
                    {
                        opcode: 'opuestoA',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'opuesto a [NUMERO]',
                        arguments: {
                            NUMERO: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 90
                            }
                        }
                    },
                    {
                        opcode: 'estanEnMismaDireccion',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '¿[NUMERO1] y [NUMERO2] están en la misma dirección?',
                        arguments: {
                            NUMERO1: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 90
                            },
                            NUMERO2: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 90
                            }
                        }
                    },
                    {
                        opcode: 'estaEnHorizontal',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '¿[NUMERO] está en horizontal?',
                        arguments: {
                            NUMERO: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 90
                            }
                        }
                    },
                    {
                        opcode: 'estaEnVertical',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '¿[NUMERO] está en vertical?',
                        arguments: {
                            NUMERO: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 0
                            }
                        }
                    }
                ]
            };
        }

        // Función auxiliar para normalizar ángulos al rango -180 a 180
        normalizarAngulo(angulo) {
            angulo = angulo % 360;
            if (angulo > 180) {
                angulo -= 360;
            } else if (angulo <= -180) {
                angulo += 360;
            }
            return angulo;
        }

        // Bloque: dirección aleatoria
        direccionAleatoria() {
            return Math.floor(Math.random() * 361) - 180;
        }

        // Bloque: opuesto a (número)
        opuestoA(args) {
            let numero = parseFloat(args.NUMERO);
            let opuesto = numero + 180;
            return this.normalizarAngulo(opuesto);
        }

        // Bloque: ¿(numero) y (numero) están en la misma dirección?
        estanEnMismaDireccion(args) {
            let numero1 = this.normalizarAngulo(parseFloat(args.NUMERO1));
            let numero2 = this.normalizarAngulo(parseFloat(args.NUMERO2));
            
            // Considera que están en la misma dirección si la diferencia es menor a 1 grado
            let diferencia = Math.abs(numero1 - numero2);
            if (diferencia > 180) {
                diferencia = 360 - diferencia;
            }
            
            return diferencia < 1;
        }

        // Bloque: ¿(numero) está en horizontal?
        estaEnHorizontal(args) {
            let numero = this.normalizarAngulo(parseFloat(args.NUMERO));
            
            // Horizontal: 90 grados (derecha) o -90 grados (izquierda)
            return Math.abs(numero) === 90;
        }

        // Bloque: ¿(numero) está en vertical?
        estaEnVertical(args) {
            let numero = this.normalizarAngulo(parseFloat(args.NUMERO));
            
            // Vertical: 0 grados (arriba) o 180/-180 grados (abajo)
            return numero === 0 || Math.abs(numero) === 180;
        }
    }

    Scratch.extensions.register(new Direccion());
})(Scratch);