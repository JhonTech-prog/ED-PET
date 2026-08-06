import { Appointment, CartItem, TutorInfo } from '../types';
import { COMPANY_INFO } from '../data/servicesData';

/**
 * Formata um agendamento do Ed Pet em texto pronto para WhatsApp
 */
export function formatAppointmentMessage(appointment: Appointment): string {
  const { pet, tutor, serviceTitle, date, time, totalPrice, transportPickup, notes } = appointment;

  const paymentMethodLabels: Record<string, string> = {
    pix: 'Pix (Chave informada no atendimento)',
    cartao_credito: 'Cartão de Crédito',
    cartao_debito: 'Cartão de Débito',
    dinheiro: 'Dinheiro na recepção/entrega',
  };

  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  let msg = `🐾 *NOVO AGENDAMENTO AUTOMÁTICO - ED PET* 🐾\n`;
  msg += `📍 *Hospital Veterinário & Petshop Catolé*\n`;
  msg += `-------------------------------------------\n\n`;
  msg += `📋 *Código:* \`#${appointment.id}\`\n`;
  msg += `🛠️ *Serviço Solicidado:* ${serviceTitle}\n`;
  msg += `📅 *Data Preferencial:* ${formattedDate}\n`;
  msg += `⏰ *Horário:* ${time}\n`;

  if (transportPickup) {
    msg += `🚗 *Transporte Pet:* Sim (Serviço Leva & Traz Solicitado)\n`;
  }

  msg += `\n🐶 *DADOS DO PET:* \n`;
  msg += `• *Nome:* ${pet.name}\n`;
  msg += `• *Espécie/Raça:* ${pet.type === 'dog' ? 'Cão' : pet.type === 'cat' ? 'Gato' : 'Outro'} - ${pet.breed || 'SRD'}\n`;
  msg += `• *Porte:* ${pet.size.toUpperCase()} | *Idade:* ${pet.age || 'Não informada'}\n`;
  if (notes) {
    msg += `• *Observações/Alergias:* ${notes}\n`;
  }

  msg += `\n👤 *DADOS DO TUTOR:* \n`;
  msg += `• *Nome:* ${tutor.name}\n`;
  msg += `• *Telefone/WhatsApp:* ${tutor.phone}\n`;
  msg += `• *Endereço:* ${tutor.address || 'Atendimento presencial no Ed Pet'}`;
  if (tutor.neighborhood) {
    msg += `, Bairro: ${tutor.neighborhood}`;
  }
  msg += `\n`;

  msg += `• *Forma de Pagamento:* ${paymentMethodLabels[tutor.paymentMethod] || tutor.paymentMethod}\n`;
  msg += `\n💰 *VALOR ESTIMADO:* R$ ${totalPrice.toFixed(2).replace('.', ',')}\n`;
  msg += `-------------------------------------------\n`;
  msg += `Olá equipe do *Ed Pet*! Fiz o agendamento pelo site e gostaria de confirmar a reserva acima. Aguardo o retorno! Obrigado(a)! 🙏`;

  return msg;
}

/**
 * Formata pedido de Delivery / Petshop
 */
export function formatDeliveryOrderMessage(cartItems: CartItem[], tutor: TutorInfo, deliveryFee: number): string {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal + deliveryFee;

  let msg = `🛒 *NOVO PEDIDO DE DELIVERY / PETSHOP - ED PET* 🐶🐱\n`;
  msg += `📍 *Rua Maria Minervina Figueiredo, 308 - Catolé, CG*\n`;
  msg += `-------------------------------------------\n\n`;

  msg += `📦 *ITENS DO PEDIDO:*\n`;
  cartItems.forEach((item, index) => {
    msg += `${index + 1}. *${item.product.name}*\n`;
    msg += `   ${item.quantity}x R$ ${item.product.price.toFixed(2).replace('.', ',')} = R$ ${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
  });

  msg += `\n💵 *Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
  msg += `🛵 *Taxa de Entrega (Campina Grande):* R$ ${deliveryFee.toFixed(2).replace('.', ',')}\n`;
  msg += `💰 *TOTAL DO PEDIDO:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;

  msg += `👤 *DADOS PARA ENTREGA:*\n`;
  msg += `• *Cliente:* ${tutor.name}\n`;
  msg += `• *WhatsApp:* ${tutor.phone}\n`;
  msg += `• *Endereço:* ${tutor.address}, ${tutor.neighborhood} - Campina Grande/PB\n`;
  msg += `• *Pagamento:* ${tutor.paymentMethod.toUpperCase()}\n`;
  msg += `-------------------------------------------\n`;
  msg += `Olá Ed Pet! Gostaria de receber esse pedido de delivery no meu endereço. Podem confirmar o envio?`;

  return msg;
}

/**
 * Gera a URL oficial de redirecionamento para o WhatsApp do Ed Pet
 */
export function getWhatsAppUrl(messageText: string, phoneRaw: string = COMPANY_INFO.phoneRaw): string {
  const encodedText = encodeURIComponent(messageText);
  return `https://wa.me/${phoneRaw}?text=${encodedText}`;
}

/**
 * Dispara a abertura automática do WhatsApp em uma nova janela/aba
 */
export function sendToWhatsAppAuto(messageText: string, phoneRaw: string = COMPANY_INFO.phoneRaw) {
  const url = getWhatsAppUrl(messageText, phoneRaw);
  window.open(url, '_blank', 'noopener,noreferrer');
}
