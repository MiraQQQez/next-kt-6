import TheatreScene from '@/components/TheatreScene';
import Curtain from '@/components/Curtain';
import Spotlight from '@/components/Spotlight';
import SassDemo from '@/components/SassDemo';
import StyledShowcase from '@/components/StyledShowcase';
import TheatreCardWrapper from '@/components/TheatreCardWrapper';

export default function Home() {
  return (
    <TheatreScene title="Theatre of Tragedy">
      <div className="space-y-12">
        {/* Секция с занавесом */}
        <section>
          <h2 className="font-bold text-2xl text-center mb-6 text-yellow-500">
            Драматический занавес
          </h2>
          <Curtain>
            <div className="text-center space-y-4">
              <h3 className="font-extrabold text-3xl text-center text-yellow-400">
                Сцена открывается...
              </h3>
              <p className="font-medium text-lg text-yellow-600 max-w-2xl mx-auto leading-relaxed">
                Театр начинается с занавеса. Красный бархат, золотая кисть, 
                ожидание в зале... Каждый спектакль - это уникальная история, 
                рожденная в свете прожекторов.
              </p>
            </div>
          </Curtain>
        </section>

        {/* Секция с прожектором */}
        <section>
          <h2 className="font-bold text-2xl text-center mb-6 text-yellow-500">
            Свет рампы
          </h2>
          <Spotlight intensity={60} color="#fffacd">
            <div className="space-y-6">
              <h3 className="text-4xl font-bold">
                Под светом прожектора
              </h3>
              <p className="text-xl leading-relaxed">
                "Весь мир - театр, а люди в нем актеры"<br/>
                <span className="text-lg opacity-80">~ Уильям Шекспир</span>
              </p>
            </div>
          </Spotlight>
        </section>

        {/* Секция с демонстрацией SASS */}
        <section className="py-8">
          <SassDemo />
        </section>

        {/* Секция с демонстрацией Styled Components */}
        <section className="py-8">
          <StyledShowcase />
        </section>

        {/* Секция с карточками Styled Components */}
        <section className="py-8">
          <h2 className="font-black text-3xl mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 text-center">
            Styled Components Карточки
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <TheatreCardWrapper
              icon="🎭"
              title="Театр Искусств"
              description="Погрузитесь в мир драматического искусства, где каждая постановка - это уникальная история, рассказанная языком сцены."
              accent={true}
              largeText={true}
            />
            <TheatreCardWrapper
              icon="🎪"
              title="Цирк Удивлений"
              description="Невероятные шоу, акробатические трюки и клоунадные представления ждут вас в нашем цирке."
              accent={false}
              largeText={false}
            />
          </div>
        </section>
      </div>
    </TheatreScene>
  );
}
