import { motion } from 'motion/react'
import { Container } from '@/components/ui/Container'
import { Contador } from '@/components/Contador'
import { contenedorEscalonado, itemEscalonado } from '@/lib/animaciones'

const CIFRAS = [
  { valor: 9, sufijo: '', etiqueta: 'años atendiendo en el barrio' },
  { valor: 4200, sufijo: '+', etiqueta: 'turnos realizados' },
  { valor: 5, sufijo: '', etiqueta: 'profesionales matriculadas' },
  { valor: 96, sufijo: '%', etiqueta: 'de clientas que vuelven' },
] as const

export function Cifras() {
  return (
    <section aria-labelledby="cifras-titulo" className="border-y border-borde py-14">
      <Container>
        <h2 id="cifras-titulo" className="sr-only">
          El centro en números
        </h2>

        <motion.dl
          data-animar
          variants={contenedorEscalonado}
          initial="oculto"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {CIFRAS.map((cifra) => (
            <motion.div key={cifra.etiqueta} variants={itemEscalonado} className="text-center">
              <dt className="sr-only">{cifra.etiqueta}</dt>
              <dd>
                <Contador
                  hasta={cifra.valor}
                  sufijo={cifra.sufijo}
                  className="block font-display text-4xl tabular-nums sm:text-5xl"
                />
                <span aria-hidden="true" className="mt-2 block text-sm text-tinta-suave">
                  {cifra.etiqueta}
                </span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  )
}
