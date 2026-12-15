
import {
  BookOpen,
  Headset,
  PackageSearch,
  CalendarCheck,
} from 'lucide-react'

export const chatbotTypes = [
  {
    id: 'knowledge_assistant',
    name: 'Knowledge Assistant',
    description:
      'Answer questions about your business, products and website content.',
    icon: BookOpen,
    available: true,
    route: '/chatbots/knowledge-assistant',
  },
  {
    id: 'service_assistant',
    name: 'Service Assistant',
    description:
      'Help customers with service requests and support queries.',
    icon: Headset,
    available: false,
    route: '/chatbots/service-assistant',
  },
  {
    id: 'service_tracking',
    name: 'Service Tracking',
    description:
      'Help customers track orders and service status.',
    icon: PackageSearch,
    available: false,
    route: '/chatbots/service-tracking',
  },
  {
    id: 'appointment_assistant',
    name: 'Appointment Assistant',
    description:
      'Help customers check availability and book appointments.',
    icon: CalendarCheck,
    available: false,
    route: '/chatbots/appointment-assistant',
  },
]
