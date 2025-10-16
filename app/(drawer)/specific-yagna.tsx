import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import {
    Button,
    Card,
    Chip,
    IconButton,
    useTheme
} from 'react-native-paper';
import Animated, {
    FadeIn
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

interface YagnaEvent {
  id: string;
  title: string;
  titleHindi: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  priest: string;
  location: string;
  type: 'Havan' | 'Puja' | 'Aarti' | 'Kirtan' | 'Special';
  status: 'upcoming' | 'live' | 'completed';
  maxParticipants: number;
  currentParticipants: number;
  price: number;
  benefits: string[];
  requirements: string[];
  isBookmarked: boolean;
}

const mockEvents: YagnaEvent[] = [
  {
    id: '1',
    title: 'Maha Shivratri Havan',
    titleHindi: 'महा शिवरात्रि हवन',
    description: 'Special fire ceremony dedicated to Lord Shiva on the auspicious night of Maha Shivratri',
    date: '2024-03-08',
    time: '18:00',
    duration: '3 hours',
    priest: 'Pandit Ram Sharma',
    location: 'Haridwar, Uttarakhand',
    type: 'Havan',
    status: 'upcoming',
    maxParticipants: 100,
    currentParticipants: 45,
    price: 0,
    benefits: [
      'Divine blessings from Lord Shiva',
      'Removal of negative karma',
      'Spiritual purification',
      'Peace and prosperity'
    ],
    requirements: [
      'Clean and sacred space',
      'Pure intentions',
      'Devotional mindset'
    ],
    isBookmarked: false
  },
  {
    id: '2',
    title: 'Ganga Aarti',
    titleHindi: 'गंगा आरती',
    description: 'Daily evening prayer ceremony by the sacred Ganges river',
    date: '2024-02-15',
    time: '19:00',
    duration: '1 hour',
    priest: 'Pandit Krishna Das',
    location: 'Varanasi, Uttar Pradesh',
    type: 'Aarti',
    status: 'live',
    maxParticipants: 500,
    currentParticipants: 320,
    price: 0,
    benefits: [
      'Spiritual cleansing',
      'Connection with divine mother',
      'Mental peace',
      'Blessings for family'
    ],
    requirements: [
      'Devotional attitude',
      'Respect for tradition'
    ],
    isBookmarked: true
  },
  {
    id: '3',
    title: 'Navratri Special Puja',
    titleHindi: 'नवरात्रि विशेष पूजा',
    description: 'Nine-day festival dedicated to Goddess Durga with special rituals',
    date: '2024-04-09',
    time: '06:00',
    duration: '2 hours',
    priest: 'Pandit Suresh Kumar',
    location: 'Rishikesh, Uttarakhand',
    type: 'Puja',
    status: 'upcoming',
    maxParticipants: 200,
    currentParticipants: 78,
    price: 500,
    benefits: [
      'Goddess blessings',
      'Strength and courage',
      'Protection from evil',
      'Fulfillment of desires'
    ],
    requirements: [
      'Registration required',
      'Traditional attire preferred',
      'Fasting recommended'
    ],
    isBookmarked: false
  }
];

export default function SpecificYagnaScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedEvent, setSelectedEvent] = useState<YagnaEvent | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [events, setEvents] = useState<YagnaEvent[]>(mockEvents);

  const eventTypes = ['all', 'Havan', 'Puja', 'Aarti', 'Kirtan', 'Special'];

  const filteredEvents = events.filter(event => {
    if (filterType !== 'all' && event.type !== filterType) return false;
    return event.date === selectedDate;
  });

  const handleBookmark = (eventId: string) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, isBookmarked: !event.isBookmarked }
        : event
    ));
  };

  const handleJoinEvent = (event: YagnaEvent) => {
    if (event.status === 'live') {
      Alert.alert(
        'Join Live Ceremony',
        `Join ${event.title} now?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Join Now', onPress: () => {/* Navigate to live stream */} }
        ]
      );
    } else if (event.status === 'upcoming') {
      Alert.alert(
        'Register for Event',
        `Register for ${event.title}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Register', onPress: () => {/* Handle registration */} }
        ]
      );
    }
  };

  const renderEventCard = (event: YagnaEvent) => (
    <Animated.View 
      key={event.id}
      entering={FadeIn.delay(200)}
      style={styles.eventCardContainer}
    >
      <Card 
        style={[
          styles.eventCard, 
          { 
            backgroundColor: theme.colors.surface,
            borderColor: event.status === 'live' ? theme.colors.primary : 'transparent',
            borderWidth: event.status === 'live' ? 2 : 0
          }
        ]}
        onPress={() => setSelectedEvent(event)}
      >
        <Card.Content style={styles.eventCardContent}>
          <View style={styles.eventHeader}>
            <View style={styles.eventTitleContainer}>
              <Text style={[styles.eventTitle, { color: theme.colors.onSurface }]}>
                {event.title}
              </Text>
              <Text style={[styles.eventTitleHindi, { color: theme.colors.primary }]}>
                {event.titleHindi}
              </Text>
            </View>
            <View style={styles.eventActions}>
              <IconButton
                icon={event.isBookmarked ? 'bookmark' : 'bookmark-outline'}
                iconColor={event.isBookmarked ? theme.colors.primary : theme.colors.onSurfaceVariant}
                size={24}
                onPress={() => handleBookmark(event.id)}
              />
              <Chip 
                style={[
                  styles.statusChip,
                  { 
                    backgroundColor: event.status === 'live' ? '#FF4444' : 
                                  event.status === 'upcoming' ? theme.colors.primary : 
                                  theme.colors.surfaceVariant
                  }
                ]}
                textStyle={{ color: 'white', fontSize: 12 }}
              >
                {event.status.toUpperCase()}
              </Chip>
            </View>
          </View>

          <Text style={[styles.eventDescription, { color: theme.colors.onSurfaceVariant }]}>
            {event.description}
          </Text>

          <View style={styles.eventDetails}>
            <View style={styles.eventDetailItem}>
              <Ionicons name="time" size={16} color={theme.colors.onSurfaceVariant} />
              <Text style={[styles.eventDetailText, { color: theme.colors.onSurfaceVariant }]}>
                {event.time} ({event.duration})
              </Text>
            </View>
            <View style={styles.eventDetailItem}>
              <Ionicons name="person" size={16} color={theme.colors.onSurfaceVariant} />
              <Text style={[styles.eventDetailText, { color: theme.colors.onSurfaceVariant }]}>
                {event.priest}
              </Text>
            </View>
            <View style={styles.eventDetailItem}>
              <Ionicons name="location" size={16} color={theme.colors.onSurfaceVariant} />
              <Text style={[styles.eventDetailText, { color: theme.colors.onSurfaceVariant }]}>
                {event.location}
              </Text>
            </View>
          </View>

          <View style={styles.eventFooter}>
            <View style={styles.participantsInfo}>
              <Ionicons name="people" size={16} color={theme.colors.primary} />
              <Text style={[styles.participantsText, { color: theme.colors.primary }]}>
                {event.currentParticipants}/{event.maxParticipants}
              </Text>
            </View>
            {event.price > 0 && (
              <Chip 
                style={[styles.priceChip, { backgroundColor: theme.colors.primaryContainer }]}
                textStyle={{ color: theme.colors.onPrimaryContainer }}
              >
                ₹{event.price}
              </Chip>
            )}
          </View>

          <Button
            mode={event.status === 'live' ? 'contained' : 'outlined'}
            onPress={() => handleJoinEvent(event)}
            style={styles.joinButton}
            labelStyle={styles.joinButtonLabel}
          >
            {event.status === 'live' ? 'Join Live' : 
             event.status === 'upcoming' ? 'Register' : 'View Recording'}
          </Button>
        </Card.Content>
      </Card>
    </Animated.View>
  );

  const renderFilterChips = () => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={styles.filterContainer}
      contentContainerStyle={styles.filterContent}
    >
      {eventTypes.map((type) => (
        <Chip
          key={type}
          selected={filterType === type}
          onPress={() => setFilterType(type)}
          style={[
            styles.filterChip,
            { 
              backgroundColor: filterType === type ? theme.colors.primary : theme.colors.surfaceVariant 
            }
          ]}
          textStyle={{ 
            color: filterType === type ? theme.colors.onPrimary : theme.colors.onSurfaceVariant 
          }}
        >
          {type === 'all' ? 'All' : type}
        </Chip>
      ))}
    </ScrollView>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.colors.onBackground }]}>
            Yagna Schedule
          </Text>
          <Text style={[styles.headerSubtitle, { color: theme.colors.onSurfaceVariant }]}>
            Find and join sacred ceremonies
          </Text>
        </View>

        {/* Calendar */}
        <Card style={[styles.calendarCard, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Calendar
              onDayPress={(day) => setSelectedDate(day.dateString)}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: theme.colors.primary,
                }
              }}
              theme={{
                backgroundColor: theme.colors.surface,
                calendarBackground: theme.colors.surface,
                textSectionTitleColor: theme.colors.onSurface,
                selectedDayBackgroundColor: theme.colors.primary,
                selectedDayTextColor: theme.colors.onPrimary,
                todayTextColor: theme.colors.primary,
                dayTextColor: theme.colors.onSurface,
                textDisabledColor: theme.colors.onSurfaceVariant,
                dotColor: theme.colors.primary,
                selectedDotColor: theme.colors.onPrimary,
                arrowColor: theme.colors.primary,
                monthTextColor: theme.colors.onSurface,
                indicatorColor: theme.colors.primary,
                textDayFontFamily: 'Mukta_400Regular',
                textMonthFontFamily: 'Mukta_600SemiBold',
                textDayHeaderFontFamily: 'Mukta_600SemiBold',
              }}
            />
          </Card.Content>
        </Card>

        {/* Filter Chips */}
        {renderFilterChips()}

        {/* Events List */}
        <View style={styles.eventsSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Events on {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
          
          {filteredEvents.length > 0 ? (
            <View style={styles.eventsList}>
              {filteredEvents.map(renderEventCard)}
            </View>
          ) : (
            <Card style={[styles.emptyCard, { backgroundColor: theme.colors.surface }]}>
              <Card.Content style={styles.emptyContent}>
                <Ionicons name="calendar-outline" size={48} color={theme.colors.onSurfaceVariant} />
                <Text style={[styles.emptyTitle, { color: theme.colors.onSurface }]}>
                  No Events Today
                </Text>
                <Text style={[styles.emptyDescription, { color: theme.colors.onSurfaceVariant }]}>
                  Check other dates or different event types
                </Text>
              </Card.Content>
            </Card>
          )}
        </View>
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
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Mukta_700Bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Mukta_400Regular',
  },
  calendarCard: {
    marginBottom: 20,
    borderRadius: 16,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterContent: {
    paddingHorizontal: 4,
  },
  filterChip: {
    marginRight: 8,
  },
  eventsSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 16,
  },
  eventsList: {
    gap: 16,
  },
  eventCardContainer: {
    marginBottom: 16,
  },
  eventCard: {
    borderRadius: 16,
    elevation: 2,
  },
  eventCardContent: {
    padding: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  eventTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 4,
  },
  eventTitleHindi: {
    fontSize: 16,
    fontFamily: 'NotoSansDevanagari_700Bold',
  },
  eventActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusChip: {
    height: 24,
  },
  eventDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 20,
    marginBottom: 16,
  },
  eventDetails: {
    gap: 8,
    marginBottom: 16,
  },
  eventDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eventDetailText: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  participantsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  participantsText: {
    fontSize: 14,
    fontFamily: 'Mukta_600SemiBold',
  },
  priceChip: {
    height: 28,
  },
  joinButton: {
    borderRadius: 12,
  },
  joinButtonLabel: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
  },
  emptyCard: {
    borderRadius: 16,
    marginTop: 20,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: 'Mukta_600SemiBold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    textAlign: 'center',
  },
});