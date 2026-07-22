import { Link } from 'react-router-dom';
import { useNavigate, useLocation } from "react-router-dom";
import React, { useState, useRef } from 'react';
import { CATALOGO_PELIS } from '../data/movies';
import reservaHero from "../assets/img/hero-reserva.webp";
import minus from "../assets/img/minus-tickets.svg";
import plus from "../assets/img/plus-tickets.svg";
import Button from '../components/Button'
import check from "../assets/img/pay-check.svg";

const CheckoutPage = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);

  // Referencia para las migas de pan (puedes mantenerla si la usas en otro sitio, si no, se puede borrar)
  const stepsRef = useRef(null);

  // FUNCIÓN MODIFICADA: Ahora cambia el paso y sube arriba del todo de la página
  const changeStepAndScroll = (stepNumber) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Estados del paso 1
  const [ticketType, setTicketType] = useState(location.state?.ticketType || 'individual');
  const [selectedDay, setSelectedDay] = useState(location.state?.selectedDay || null);
  const [selectedMovie, setSelectedMovie] = useState(location.state?.selectedMovie || null);
  const [quantity, setQuantity] = useState(1);

  // Estados del paso 2
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    confirmEmail: '',
    newsletter: false
  });
  const [errors, setErrors] = useState({});

  // Estados del paso 4 (Pago)
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  const [paymentErrors, setPaymentErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderReference, setOrderReference] = useState('');

  const PRICES = { individual: 5, diario: 15, completo: 28 };

  const dayMapping = {
    viernes: '16/10',
    sabado: '17/10',
    domingo: '18/10'
  };

  const handleTypeChange = (type) => {
    setTicketType(type);
    setSelectedDay(null);
    setSelectedMovie(null);
    setQuantity(1);
  };

  const handleDayChange = (day) => {
    setSelectedDay(day);
    setSelectedMovie(null);
    setQuantity(1);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
      }
      formattedValue = formattedValue.slice(0, 5);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setPaymentData({ ...paymentData, [name]: formattedValue });
    if (paymentErrors[name]) {
      setPaymentErrors({ ...paymentErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!formData.apellidos.trim()) newErrors.apellidos = 'Los apellidos son obligatorios.';
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'El formato del correo electrónico no es válido.';
    }
    if (!formData.confirmEmail.trim()) {
      newErrors.confirmEmail = 'Debes confirmar tu correo electrónico.';
    } else if (formData.email !== formData.confirmEmail) {
      newErrors.confirmEmail = 'Los correos electrónicos no coinciden.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors = {};
    const cleanCard = paymentData.cardNumber.replace(/\s/g, '');

    if (cleanCard.length < 16) {
      newErrors.cardNumber = 'Número de tarjeta inválido (requiere 16 dígitos).';
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentData.expiryDate)) {
      newErrors.expiryDate = 'Formato MM/AA inválido.';
    } else {
      const [month, year] = paymentData.expiryDate.split('/').map(Number);
      const currentYear = parseInt(new Date().getFullYear().toString().slice(-2));
      const currentMonth = new Date().getMonth() + 1;
      if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.expiryDate = 'La tarjeta está caducada.';
      }
    }

    if (paymentData.cvv.length < 3) {
      newErrors.cvv = 'CVV inválido (mínimo 3 dígitos).';
    }

    if (!paymentData.cardName.trim()) {
      newErrors.cardName = 'El nombre del titular es obligatorio.';
    }

    setPaymentErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStepTwo = (e) => {
    e.preventDefault();
    if (validateForm()) {
      changeStepAndScroll(3);
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        const randomRef = `SR-2026-${Math.floor(10000 + Math.random() * 90000)}`;
        setOrderReference(randomRef);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2500);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setTicketType('individual');
    setSelectedDay(null);
    setSelectedMovie(null);
    setQuantity(1);
    setFormData({ nombre: '', apellidos: '', email: '', confirmEmail: '', newsletter: false });
    setPaymentData({ cardNumber: '', expiryDate: '', cvv: '', cardName: '' });
    setIsSuccess(false);
  };

  const filteredMovies = CATALOGO_PELIS.filter(
    (movie) => movie.proyeccion === dayMapping[selectedDay]
  );

  const isSelectionComplete =
    (ticketType === 'individual' && selectedMovie) ||
    (ticketType === 'diario' && selectedDay) ||
    (ticketType === 'completo');

  const getTicketLabel = () => {
    if (ticketType === 'individual') return 'Entrada Individual';
    if (ticketType === 'diario') return 'Abono Diario';
    return 'Pase Completo';
  };

  const getFormattedDate = () => {
    if (ticketType === 'completo') return '16, 17 y 18 de Octubre';
    const dateStr = dayMapping[selectedDay];
    if (dateStr === '16/10') return '16 de Octubre';
    if (dateStr === '17/10') return '17 de Octubre';
    if (dateStr === '18/10') return '18 de Octubre';
    return '';
  };

  return (
    <main className="bg-black min-h-screen pb-20 ">

      {/* 1. HERO */}
      {!isSuccess && (
        <section className="relative mb-20">
          <img src={reservaHero} alt="Entradas" className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover" />
          <h1 className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40" style={{ fontFamily: "Mirtha Display" }}>
            RESERVA DE ENTRADAS
          </h1>
        </section>
      )}

      <div className="px-6">

        {/* 2. MIGAS DE PAN */}
        {!isSuccess && (
          <nav ref={stepsRef} className="flex gap-5 justify-center lg:gap-30 border-b border-[var(--color-gray)] px-4 py-2 mb-8 uppercase text-xs lg:text-base scroll-mt-6 ">
            <span className={currentStep === 1 ? "text-[var(--color-orange)] " : "text-[var(--color-gray)]"}>1. Selección</span>
            <span className={currentStep === 2 ? "text-[var(--color-orange)]" : "text-[var(--color-gray)]"}>2. Datos</span>
            <span className={currentStep === 3 ? "text-[var(--color-orange)]" : "text-[var(--color-gray)]"}>3. Resumen</span>
            <span className={currentStep === 4 ? "text-[var(--color-orange)]" : "text-[var(--color-gray)]"}>4. Pago</span>
          </nav>
        )}

        {/* CONTENEDOR PRINCIPAL */}
        <div className="w-full max-w-2xl mx-auto px-4 flex flex-col gap-8">

          {/* PANTALLA PASO FINAL: RESERVA COMPLETADA */}
          {isSuccess ? (
            <div className="text-center pt-10 pb-4 flex flex-col items-center justify-between min-h-[75vh] animate-fadeIn">
              <h2 className="text-[var(--color-beige)] text-2xl lg:text-3xl tracking-widest uppercase mx-auto" style={{ fontFamily: "Mirtha Display" }}>
                GRACIAS POR FORMAR PARTE DE SILENCIO ROTO
              </h2>

              <div className="my-10 flex items-center justify-center">
                <div className="w-20 h-20 flex items-center justify-center">
                  <img
                    src={check}
                    alt="Pago completado con éxito"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 px-2">
                <p style={{ fontFamily: "Plus Jakarta Sans" }} className="text-[var(--color-gray)] text-sm">
                  Las entradas han sido enviadas al correo electrónico indicado durante el proceso de compra.
                </p>
              </div>

              <div className="mt-6 mb-10 flex flex-col gap-1 font-sans">
                <span className="text-[var(--color-orange)] text-sm uppercase font-semibold">
                  REFERENCIA DE COMPRA
                </span>
                <span className="text-[var(--color-gray)] text-sm">
                  {orderReference || "SR-2026-153800"}
                </span>
              </div>

              <Button
                variant="primary"
                text="VOLVER AL INICIO"
                onClick={() => {
                  if (typeof handleReset === 'function') handleReset();
                  navigate("/");
                  window.scrollTo(0, 0);
                }}
              />
            </div>
          ) : (
            <>
              {/* VISTA DEL PASO 1: SELECCIÓN */}
              {currentStep === 1 && (
                <>
                  <p className="text-sm md:text-base lg:text-base text-[var(--color-gray)]"
                    style={{ fontFamily: "Plus Jakarta Sans" }}>
                    Las entradas están sujetas a disponibilidad. Máximo 9 entradas por compra.
                  </p>

                  <div className="flex flex-col gap-3 font-sans" style={{ fontFamily: "Plus Jakarta Sans" }} >
                    <h2 className="text-sm md:text-base lg:text-base text-[var(--color-orange)]"
                    >SELECCIONA EL TIPO DE ENTRADA</h2>
                    {['individual', 'diario', 'completo'].map((type) => (
                      <button
                        key={type}
                        onClick={() => handleTypeChange(type)}
                        className={`cursor-pointer w-full py-3.5 border text-sm uppercase tracking-wider transition-all ${ticketType === type ? 'border-[var(--color-orange)] text-[var(--color-orange)] bg-[var(--color-orange)]/5' : 'border-[var(--color-gray)] text-[var(--color-gray)] hover:border-[var(--color-gray)]'
                          }`}
                      >
                        Entrada {type === 'individual' ? 'individual' : type === 'diario' ? 'diario' : 'completa'}
                      </button>
                    ))}
                  </div>

                  {(ticketType === 'individual' || ticketType === 'diario') && (
                    <div className="flex flex-col gap-3 font-sans" style={{ fontFamily: "Plus Jakarta Sans" }}>
                      <h2 className="text-sm md:text-base lg:text-base text-[var(--color-orange)]">SELECCIONA UN DÍA</h2>
                      {['viernes', 'sabado', 'domingo'].map((day) => (
                        <button
                          key={day}
                          onClick={() => handleDayChange(day)}
                          className={`cursor-pointer w-full py-3.5 border text-sm tracking-wider transition-all ${selectedDay === day ? 'border-[var(--color-orange)] text-[var(--color-orange)] bg-[var(--color-orange)]/5' : 'border-[var(--color-gray)] text-[var(--color-gray)] hover:border-[var(--color-gray)]'}`}
                        >
                          {day.charAt(0).toUpperCase() + day.slice(1)} {dayMapping[day]}
                        </button>
                      ))}
                    </div>
                  )}

                  {ticketType === 'individual' && selectedDay && (
                    <div className="flex flex-col gap-3 font-sans" style={{ fontFamily: "Plus Jakarta Sans" }}>
                      <h2 className="text-sm md:text-base lg:text-base text-[var(--color-orange)]">SELECCIONA UNA PROYECCIÓN</h2>
                      <div className="flex flex-col gap-2">
                        {filteredMovies.map((movie) => (
                          <button
                            key={movie.id}
                            onClick={() => setSelectedMovie(movie)}
                            className={`cursor-pointer w-full py-3 px-4 border text-left text-s transition-all flex justify-between items-center ${selectedMovie?.id === movie.id ? 'border-[var(--color-orange)] text-[var(--color-orange)] bg-[var(--color-orange)]/5' : 'border-[var(--color-gray)] text-[var(--color-gray)] hover:border-[var(--color-gray)]'}`}
                          >
                            <span className="truncate max-w-[200px] lg:max-w-[280px]">{movie.titulo}</span>
                            <span className={`shrink-0 font-mono transition-all ${selectedMovie?.id === movie.id ? 'text-[var(--color-orange)]' : 'text-[var(--color-gray)]'
                              }`}>
                              {movie.hora}h
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isSelectionComplete && (
                    <div className="flex flex-col gap-6 mt-2" style={{ fontFamily: "Plus Jakarta Sans" }}>
                      <div className="flex flex-col gap-3">
                        <h2 className="text-[var(--color-orange)] text-sm uppercase">SELECCIONA LA CANTIDAD DE ENTRADAS</h2>
                        <div className="flex items-center justify-between p-2">
                          <span className="text-sm text-[var(--color-gray)]">Cantidad de entradas</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setQuantity(Math.max(1, quantity - 1))}
                              disabled={quantity === 1}
                              className={`transition-opacity flex items-center justify-center ${quantity === 1 ? 'cursor-not-allowed opacity-30' : 'hover:opacity-90'
                                }`}
                            >
                              <img src={minus} alt="Menos" className="w-6 h-6 select-none cursor-pointer" />
                            </button>

                            <span className="text-sm w-6 text-center block text-[var(--color-gray)]">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => setQuantity(Math.min(9, quantity + 1))}
                              disabled={quantity === 9}
                              className={`transition-opacity flex items-center justify-center ${quantity === 9 ? 'cursor-not-allowed opacity-30' : 'hover:opacity-90'
                                }`}
                            >
                              <img src={plus} alt="Más" className="w-6 h-6 select-none cursor-pointer" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="border border-[var(--color-gray)] p-4 flex flex-col gap-2 mb-4">
                        <h3 className="text-[var(--color-orange)] text-s tracking-wider uppercase">RESUMEN</h3>
                        <div className="flex justify-between items-center text-xs text-[var(--color-gray)]">
                          <span className="text-[var(--color-orange)]">{quantity} x {getTicketLabel()}</span>
                          <span>{PRICES[ticketType] * quantity} € / I.V.A Incluido</span>
                        </div>
                      </div>

                      <Button
                        onClick={() => changeStepAndScroll(2)}
                        text="CONFIRMAR"
                        variant="primary"
                      />
                    </div>
                  )}
                </>
              )}

              {/* VISTA DEL PASO 2: DATOS DEL PAGADOR */}
              {currentStep === 2 && (
                <form style={{ fontFamily: "Plus Jakarta Sans" }} onSubmit={handleNextStepTwo} className="flex flex-col gap-7">
                  <h2 className="text-sm md:text-base lg:text-base text-[var(--color-gray)]">Rellene los datos para recibir sus entradas y gestionar la compra. Las entradas se enviarán al correo electrónico indicado.</h2>
                  {['nombre', 'apellidos', 'email', 'confirmEmail'].map((field) => (
                    <div key={field} className="flex flex-col gap-1.5">
                      <label className="text-xs uppercase text-[var(--color-orange)] tracking-wider">
                        {field === 'confirmEmail' ? 'Repetir Correo Electrónico' : field === 'email' ? 'Correo Electrónico' : field}
                      </label>
                      <input
                        type={field.toLowerCase().includes('email') ? 'email' : 'text'}
                        name={field}
                        value={formData[field]}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border py-2.5 px-3 text-sm focus:outline-none transition-all text-[var(--color-gray)] ${errors[field] ? 'border-red-600' : 'border-[var(--color-gray)] focus:border-[var(--color-orange)]'}`}
                      />
                      {errors[field] && <span className="text-red-600 text-sm ">{errors[field]}</span>}
                    </div>
                  ))}
                  <div className="flex items-start gap-3 mt-2">
                    <input type="checkbox" id="newsletter" name="newsletter" checked={formData.newsletter} onChange={handleInputChange} className="mt-0.5 accent-[var(--color-orange)] border-[var(--color-gray)] bg-transparent rounded" />
                    <label htmlFor="newsletter" className="text-xs text-[var(--color-gray)] leading-tight cursor-pointer select-none">Quiero suscribirme a la newsletter para recibir novedades del festival.</label>
                  </div>
                  <div className="flex flex-col gap-3 mt-4">
                    <Button
                      onClick={() => {
                        if (validateForm()) {
                          changeStepAndScroll(3);
                        }
                      }}
                      text="CONFIRMAR"
                      variant="primary"
                    />
                    <button type="button" onClick={() => changeStepAndScroll(1)} className="text-xs text-[var(--color-gray)] underline text-center">Volver al paso anterior</button>
                  </div>
                </form>
              )}

              {/* VISTA DEL PASO 3: RESUMEN DE COMPRA */}
              {currentStep === 3 && (
                <div style={{ fontFamily: "Plus Jakarta Sans" }} className="flex flex-col gap-6">
                  <p className="text-sm md:text-base lg:text-base text-[var(--color-gray)]">Revise que toda la información a continuación es correcta para proceder al pago.</p>
                  <div className="flex flex-col">
                    <div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Tipo Entrada</span><span className="text-[var(--color-gray)]">{getTicketLabel()}</span></div>
                    <div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Fecha y Hora</span><span className="text-[var(--color-gray)]">{getFormattedDate()} {selectedMovie && `· ${selectedMovie.hora}h`}</span></div>
                    {ticketType === 'individual' && selectedMovie && (<div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Proyección</span><span className="text-[var(--color-gray)] truncate max-w-[240px]">{selectedMovie.titulo}</span></div>)}
                    <div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Cantidad de Entradas</span><span className="text-[var(--color-gray)]">{quantity}</span></div>
                    <div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Contacto</span><span className="text-[var(--color-gray)] truncate max-w-[240px]">{formData.email}</span></div>
                    <div className="flex justify-between items-center py-4 border-b border-[var(--color-gray)] text-sm"><span className="text-[var(--color-orange)] uppercase tracking-wider">Total</span><span className="text-[var(--color-gray)] ">{PRICES[ticketType] * quantity} € / I.V.A. Incluido</span></div>
                  </div>
                  <div className="flex flex-col gap-3 mt-4">
                    <Button
                      onClick={() => changeStepAndScroll(4)}
                      text="CONFIRMAR"
                      variant="primary"
                    />
                    <button type="button" onClick={() => changeStepAndScroll(2)} className="text-xs text-[var(--color-gray)] underline text-center">Volver a corregir datos</button>
                  </div>
                </div>
              )}

              {/* VISTA DEL PASO 4: PAGO */}
              {currentStep === 4 && (
                <div className="flex flex-col gap-6" style={{ fontFamily: "Plus Jakarta Sans" }}>
                  <p className="text-sm md:text-base lg:text-base text-[var(--color-gray)]">
                    Su reserva está casi lista. Finalice el proceso de pago para confirmar las entradas.
                  </p>

                  <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-5">
                    <div className="border border-[var(--color-orange)] p-5 flex flex-col gap-4">
                      <h3 className="text-[var(--color-orange)] text-center text-sm tracking-widest uppercase mb-1">
                        TARJETA BANCARIA
                      </h3>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm text-[var(--color-orange)] font-medium">Número de tarjeta</label>
                        <input
                          type="text"
                          name="cardNumber"
                          placeholder="0000 0000 0000 0000"
                          value={paymentData.cardNumber}
                          onChange={handlePaymentChange}
                          disabled={isProcessing}
                          className={`w-full bg-black border py-2 px-3 text-sm tracking-widest focus:outline-none focus:border-[var(--color-orange)] text-white ${paymentErrors.cardNumber ? 'border-red-600' : 'border-[var(--color-gray)]'}`}
                        />
                        {paymentErrors.cardNumber && <span className="text-red-600 text-[10px]">{paymentErrors.cardNumber}</span>}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm text-[var(--color-orange)] font-medium">MM/AA</label>
                        <input
                          type="text"
                          name="expiryDate"
                          placeholder="MM/AA"
                          value={paymentData.expiryDate}
                          onChange={handlePaymentChange}
                          disabled={isProcessing}
                          className={`w-full bg-black border py-2 px-3 text-sm focus:outline-none focus:border-[var(--color-orange)] text-white ${paymentErrors.expiryDate ? 'border-red-600' : 'border-[var(--color-gray)]'}`}
                        />
                        {paymentErrors.expiryDate && <span className="text-red-600 text-[10px]">{paymentErrors.expiryDate}</span>}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm text-[var(--color-orange)] font-medium">CVV</label>
                        <input
                          type="password"
                          name="cvv"
                          placeholder="•••"
                          value={paymentData.cvv}
                          onChange={handlePaymentChange}
                          disabled={isProcessing}
                          className={`w-full bg-black border py-2 px-3 text-sm focus:outline-none focus:border-[var(--color-orange)] text-white ${paymentErrors.cvv ? 'border-red-600' : 'border-[var(--color-gray)]'}`}
                        />
                        {paymentErrors.cvv && <span className="text-red-600 text-[10px]">{paymentErrors.cvv}</span>}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm text-[var(--color-orange)] font-medium">Nombre del titular</label>
                        <input
                          type="text"
                          name="cardName"
                          value={paymentData.cardName}
                          onChange={handlePaymentChange}
                          disabled={isProcessing}
                          className={`w-full bg-black border py-2 px-3 text-sm focus:outline-none focus:border-[var(--color-orange)] text-white ${paymentErrors.cardName ? 'border-red-600' : 'border-[var(--color-gray)]'}`}
                        />
                        {paymentErrors.cardName && <span className="text-red-600 text-[10px]">{paymentErrors.cardName}</span>}
                      </div>
                    </div>

                    <div className="flex flex-col gap-6">
                      <button type="button" className="w-full py-3.5 border border-[var(--color-gray)] bg-transparent text-[var(--color-gray)] text-xs tracking-widest uppercase font-semibold hover:border-[var(--color-gray)] transition-colors">
                        PAYPAL
                      </button>
                      <button type="button" className="w-full py-3.5 border border-[var(--color-gray)] bg-transparent text-[var(--color-gray)] text-xs tracking-widest uppercase font-semibold hover:border-[var(--color-gray)] transition-colors">
                        APPLE PAY
                      </button>
                    </div>

                    <div className="flex flex-col gap-3 mt-4">
                      <Button
                        type="button"
                        disabled={isProcessing}
                        variant="primary"
                        onClick={() => {
                          setIsProcessing(true);
                          setTimeout(() => {
                            setIsProcessing(false);
                            const randomRef = `SR-2026-${Math.floor(10000 + Math.random() * 90000)}`;
                            setOrderReference(randomRef);
                            setIsSuccess(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }, 2500);
                        }}
                        text={
                          isProcessing ? (
                            <span className="flex items-center justify-center gap-3">
                              <svg className="animate-spin h-6 w-6 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              PROCESANDO...
                            </span>
                          ) : (
                            "CONFIRMAR"
                          )
                        }
                      />

                      {!isProcessing && (
                        <button type="button" onClick={() => changeStepAndScroll(3)} className="text-xs text-[var(--color-gray)] underline text-center">
                          Volver al resumen
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;