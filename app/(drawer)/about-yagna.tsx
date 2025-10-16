import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    Card,
    Chip,
    Collapsible,
    List,
    Surface,
    useTheme
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

interface YagnaType {
  id: string;
  name: string;
  nameHindi: string;
  description: string;
  benefits: string[];
  duration: string;
  materials: string[];
  significance: string;
  icon: string;
  color: string;
}

const yagnaTypes: YagnaType[] = [
  {
    id: '1',
    name: 'Havan',
    nameHindi: 'हवन',
    description: 'Sacred fire ceremony for purification and spiritual elevation',
    benefits: [
      'Purifies the environment',
      'Removes negative energies',
      'Brings peace and prosperity',
      'Enhances spiritual growth'
    ],
    duration: '1-3 hours',
    materials: ['Ghee', 'Wood', 'Herbs', 'Mantras'],
    significance: 'Fire is considered the mouth of God in Vedic tradition',
    icon: 'flame',
    color: '#FF6B35'
  },
  {
    id: '2',
    name: 'Puja',
    nameHindi: 'पूजा',
    description: 'Ritual worship and offering to deities',
    benefits: [
      'Divine blessings',
      'Mental peace',
      'Spiritual fulfillment',
      'Family harmony'
    ],
    duration: '30 minutes - 2 hours',
    materials: ['Flowers', 'Incense', 'Lamp', 'Sweets'],
    significance: 'Direct communication with the divine',
    icon: 'flower',
    color: '#8B4513'
  },
  {
    id: '3',
    name: 'Aarti',
    nameHindi: 'आरती',
    description: 'Devotional ceremony with lamps and prayers',
    benefits: [
      'Removes darkness',
      'Brings light and wisdom',
      'Creates positive vibrations',
      'Unites community'
    ],
    duration: '15-30 minutes',
    materials: ['Lamp', 'Camphor', 'Bell', 'Flowers'],
    significance: 'Light represents knowledge and dispels ignorance',
    icon: 'bulb',
    color: '#DAA520'
  },
  {
    id: '4',
    name: 'Kirtan',
    nameHindi: 'कीर्तन',
    description: 'Devotional singing and chanting of divine names',
    benefits: [
      'Purifies the mind',
      'Reduces stress',
      'Creates joy',
      'Strengthens faith'
    ],
    duration: '1-4 hours',
    materials: ['Musical instruments', 'Devotional songs', 'Mantras'],
    significance: 'Sound vibrations connect with cosmic energy',
    icon: 'musical-notes',
    color: '#4CAF50'
  }
];

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'What is the significance of Yagna in Hindu culture?',
    answer: 'Yagna is a sacred fire ritual that has been performed for thousands of years. It represents the connection between humans and the divine, purifying the environment and bringing spiritual benefits to all participants.'
  },
  {
    question: 'Can I participate in Yagna ceremonies online?',
    answer: 'Yes! Our live streaming allows you to participate virtually from anywhere in the world. You can watch, listen to mantras, and even make offerings through our digital platform.'
  },
  {
    question: 'What should I do during a live Yagna ceremony?',
    answer: 'You can sit comfortably, listen to the mantras, and mentally participate in the prayers. Many people light a candle or incense at home to create a sacred atmosphere.'
  },
  {
    question: 'Are there specific times when Yagna is more effective?',
    answer: 'Yes, certain times like sunrise, sunset, and during festivals are considered more auspicious. However, the intention and devotion matter more than the timing.'
  }
];

export default function AboutYagnaScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [selectedYagnaType, setSelectedYagnaType] = useState<YagnaType | null>(null);

  const renderYagnaTypeCard = (yagnaType: YagnaType) => (
    <Card 
      key={yagnaType.id}
      style={[styles.yagnaCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => setSelectedYagnaType(yagnaType)}
    >
      <Card.Content style={styles.yagnaCardContent}>
        <View style={styles.yagnaCardHeader}>
          <View style={[styles.yagnaIcon, { backgroundColor: yagnaType.color }]}>
            <Ionicons name={yagnaType.icon as any} size={24} color="white" />
          </View>
          <View style={styles.yagnaCardText}>
            <Text style={[styles.yagnaName, { color: theme.colors.onSurface }]}>
              {yagnaType.name}
            </Text>
            <Text style={[styles.yagnaNameHindi, { color: theme.colors.primary }]}>
              {yagnaType.nameHindi}
            </Text>
          </View>
          <Chip 
            style={[styles.durationChip, { backgroundColor: yagnaType.color }]}
            textStyle={{ color: 'white', fontSize: 12 }}
          >
            {yagnaType.duration}
          </Chip>
        </View>
        
        <Text style={[styles.yagnaDescription, { color: theme.colors.onSurfaceVariant }]}>
          {yagnaType.description}
        </Text>
        
        <View style={styles.benefitsContainer}>
          {yagnaType.benefits.slice(0, 2).map((benefit, index) => (
            <Chip 
              key={index}
              style={[styles.benefitChip, { backgroundColor: theme.colors.primaryContainer }]}
              textStyle={{ color: theme.colors.onPrimaryContainer, fontSize: 12 }}
            >
              {benefit}
            </Chip>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  const renderFAQItem = (faq: FAQ, index: number) => (
    <Surface 
      key={index}
      style={[styles.faqItem, { backgroundColor: theme.colors.surface }]}
      elevation={1}
    >
      <TouchableOpacity
        onPress={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
        style={styles.faqHeader}
      >
        <Text style={[styles.faqQuestion, { color: theme.colors.onSurface }]}>
          {faq.question}
        </Text>
        <Ionicons 
          name={expandedFAQ === index ? 'chevron-up' : 'chevron-down'} 
          size={20} 
          color={theme.colors.onSurfaceVariant} 
        />
      </TouchableOpacity>
      
      <Collapsible collapsed={expandedFAQ !== index}>
        <View style={styles.faqAnswer}>
          <Text style={[styles.faqAnswerText, { color: theme.colors.onSurfaceVariant }]}>
            {faq.answer}
          </Text>
        </View>
      </Collapsible>
    </Surface>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryContainer]}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
              About Yagna
            </Text>
            <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
              Understanding Sacred Fire Ceremonies
            </Text>
          </View>
        </LinearGradient>

        {/* Introduction */}
        <Card style={[styles.introCard, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text style={[styles.introTitle, { color: theme.colors.onSurface }]}>
              What is Yagna?
            </Text>
            <Text style={[styles.introText, { color: theme.colors.onSurfaceVariant }]}>
              Yagna (यज्ञ) is a sacred fire ritual in Hindu tradition that involves offering 
              various materials into a consecrated fire while chanting Vedic mantras. 
              This ancient practice purifies the environment, removes negative energies, 
              and brings spiritual benefits to all participants.
            </Text>
          </Card.Content>
        </Card>

        {/* Types of Yagna */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Types of Yagna Ceremonies
          </Text>
          <View style={styles.yagnaTypesContainer}>
            {yagnaTypes.map(renderYagnaTypeCard)}
          </View>
        </View>

        {/* Benefits Section */}
        <Card style={[styles.benefitsCard, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text style={[styles.benefitsTitle, { color: theme.colors.onSurface }]}>
              Benefits of Participating in Yagna
            </Text>
            <List.Section>
              <List.Item
                title="Spiritual Growth"
                description="Enhances spiritual awareness and connection with the divine"
                left={() => <Ionicons name="sparkles" size={24} color={theme.colors.primary} />}
              />
              <List.Item
                title="Mental Peace"
                description="Reduces stress and brings inner calm"
                left={() => <Ionicons name="leaf" size={24} color={theme.colors.primary} />}
              />
              <List.Item
                title="Environmental Purification"
                description="Cleanses the atmosphere and removes negative energies"
                left={() => <Ionicons name="sunny" size={24} color={theme.colors.primary} />}
              />
              <List.Item
                title="Community Bonding"
                description="Brings people together in shared spiritual practice"
                left={() => <Ionicons name="people" size={24} color={theme.colors.primary} />}
              />
            </List.Section>
          </Card.Content>
        </Card>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Frequently Asked Questions
          </Text>
          <View style={styles.faqContainer}>
            {faqs.map(renderFAQItem)}
          </View>
        </View>

        {/* Call to Action */}
        <Card style={[styles.ctaCard, { backgroundColor: theme.colors.primaryContainer }]}>
          <Card.Content style={styles.ctaContent}>
            <Ionicons name="videocam" size={48} color={theme.colors.primary} />
            <Text style={[styles.ctaTitle, { color: theme.colors.onPrimaryContainer }]}>
              Join Live Yagna Ceremonies
            </Text>
            <Text style={[styles.ctaDescription, { color: theme.colors.onPrimaryContainer }]}>
              Experience the divine energy of sacred ceremonies from anywhere in the world
            </Text>
            <TouchableOpacity 
              style={[styles.ctaButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => {/* Navigate to live streams */}}
            >
              <Text style={[styles.ctaButtonText, { color: theme.colors.onPrimary }]}>
                Watch Live Now
              </Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerGradient: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Mukta_700Bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Mukta_400Regular',
    textAlign: 'center',
    opacity: 0.9,
  },
  introCard: {
    marginBottom: 24,
    borderRadius: 16,
  },
  introTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 12,
  },
  introText: {
    fontSize: 16,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Mukta_700Bold',
    marginBottom: 16,
  },
  yagnaTypesContainer: {
    gap: 16,
  },
  yagnaCard: {
    borderRadius: 16,
    elevation: 2,
  },
  yagnaCardContent: {
    padding: 16,
  },
  yagnaCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  yagnaIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  yagnaCardText: {
    flex: 1,
  },
  yagnaName: {
    fontSize: 18,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 2,
  },
  yagnaNameHindi: {
    fontSize: 16,
    fontFamily: 'NotoSansDevanagari_700Bold',
  },
  durationChip: {
    height: 28,
  },
  yagnaDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 20,
    marginBottom: 12,
  },
  benefitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  benefitChip: {
    height: 28,
  },
  benefitsCard: {
    marginBottom: 24,
    borderRadius: 16,
  },
  benefitsTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 16,
  },
  faqContainer: {
    gap: 12,
  },
  faqItem: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestion: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
    flex: 1,
    marginRight: 12,
  },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  faqAnswerText: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 20,
  },
  ctaCard: {
    borderRadius: 16,
    marginTop: 8,
  },
  ctaContent: {
    alignItems: 'center',
    padding: 24,
  },
  ctaTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_700Bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  ctaDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.8,
  },
  ctaButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  ctaButtonText: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
  },
});