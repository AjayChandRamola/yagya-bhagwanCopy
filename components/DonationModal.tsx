import { Ionicons } from '@expo/google-fonts';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    Button,
    Card,
    Chip,
    IconButton,
    TextInput,
    useTheme
} from 'react-native-paper';
import Animated, {
    FadeIn,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

interface DonationAmount {
  value: number;
  label: string;
  isPopular?: boolean;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  isAvailable: boolean;
}

const donationAmounts: DonationAmount[] = [
  { value: 101, label: '₹101', isPopular: true },
  { value: 251, label: '₹251' },
  { value: 501, label: '₹501' },
  { value: 1001, label: '₹1,001' },
  { value: 2501, label: '₹2,501' },
  { value: 5001, label: '₹5,001' },
];

const paymentMethods: PaymentMethod[] = [
  { id: 'upi', name: 'UPI', icon: 'phone-portrait', isAvailable: true },
  { id: 'card', name: 'Credit/Debit Card', icon: 'card', isAvailable: true },
  { id: 'netbanking', name: 'Net Banking', icon: 'business', isAvailable: true },
  { id: 'wallet', name: 'Digital Wallet', icon: 'wallet', isAvailable: true },
  { id: 'razorpay', name: 'Razorpay', icon: 'shield-checkmark', isAvailable: true },
];

interface DonationModalProps {
  visible: boolean;
  onClose: () => void;
  yagnaTitle?: string;
  priestName?: string;
}

export default function DonationModal({ 
  visible, 
  onClose, 
  yagnaTitle = "Live Yagna Ceremony",
  priestName = "Pandit Ram Sharma"
}: DonationModalProps) {
  const theme = useTheme();
  const [selectedAmount, setSelectedAmount] = useState<number>(101);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('upi');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCustomAmount, setShowCustomAmount] = useState(false);

  const modalScale = useSharedValue(0);
  const modalOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (visible) {
      modalScale.value = withSpring(1);
      modalOpacity.value = withTiming(1);
    } else {
      modalScale.value = withSpring(0);
      modalOpacity.value = withTiming(0);
    }
  }, [visible]);

  const animatedModalStyle = useAnimatedStyle(() => ({
    transform: [{ scale: modalScale.value }],
    opacity: modalOpacity.value,
  }));

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setShowCustomAmount(false);
    setCustomAmount('');
  };

  const handleCustomAmount = () => {
    setShowCustomAmount(true);
    setSelectedAmount(0);
  };

  const handleCustomAmountChange = (text: string) => {
    setCustomAmount(text);
    const amount = parseInt(text) || 0;
    setSelectedAmount(amount);
  };

  const handlePayment = async () => {
    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim()) {
      Alert.alert('Required Fields', 'Please fill in all required information');
      return;
    }

    if (selectedAmount < 1) {
      Alert.alert('Invalid Amount', 'Please enter a valid donation amount');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Donation Successful!',
        `Thank you for your donation of ₹${selectedAmount}. Your contribution helps support the sacred ceremonies.`,
        [
          {
            text: 'OK',
            onPress: () => {
              onClose();
              resetForm();
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Payment Failed', 'Please try again or use a different payment method');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setSelectedAmount(101);
    setCustomAmount('');
    setDonorName('');
    setDonorEmail('');
    setDonorPhone('');
    setShowCustomAmount(false);
    setIsProcessing(false);
  };

  const renderAmountSelector = () => (
    <View style={styles.amountSection}>
      <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
        Select Donation Amount
      </Text>
      
      <View style={styles.amountGrid}>
        {donationAmounts.map((amount) => (
          <TouchableOpacity
            key={amount.value}
            onPress={() => handleAmountSelect(amount.value)}
            style={[
              styles.amountChip,
              {
                backgroundColor: selectedAmount === amount.value 
                  ? theme.colors.primary 
                  : amount.isPopular 
                    ? theme.colors.primaryContainer 
                    : theme.colors.surfaceVariant,
                borderColor: selectedAmount === amount.value 
                  ? theme.colors.primary 
                  : 'transparent',
                borderWidth: selectedAmount === amount.value ? 2 : 0,
              }
            ]}
          >
            <Text style={[
              styles.amountText,
              {
                color: selectedAmount === amount.value 
                  ? theme.colors.onPrimary 
                  : amount.isPopular 
                    ? theme.colors.onPrimaryContainer 
                    : theme.colors.onSurfaceVariant,
                fontWeight: selectedAmount === amount.value ? 'bold' : 'normal'
              }
            ]}>
              {amount.label}
            </Text>
            {amount.isPopular && (
              <Chip 
                style={[styles.popularChip, { backgroundColor: theme.colors.primary }]}
                textStyle={{ color: theme.colors.onPrimary, fontSize: 10 }}
              >
                Popular
              </Chip>
            )}
          </TouchableOpacity>
        ))}
        
        <TouchableOpacity
          onPress={handleCustomAmount}
          style={[
            styles.amountChip,
            {
              backgroundColor: showCustomAmount 
                ? theme.colors.primary 
                : theme.colors.surfaceVariant,
              borderColor: showCustomAmount 
                ? theme.colors.primary 
                : 'transparent',
              borderWidth: showCustomAmount ? 2 : 0,
            }
          ]}
        >
          <Text style={[
            styles.amountText,
            {
              color: showCustomAmount 
                ? theme.colors.onPrimary 
                : theme.colors.onSurfaceVariant,
            }
          ]}>
            Custom
          </Text>
        </TouchableOpacity>
      </View>

      {showCustomAmount && (
        <Animated.View entering={FadeIn} style={styles.customAmountContainer}>
          <TextInput
            label="Enter Custom Amount"
            value={customAmount}
            onChangeText={handleCustomAmountChange}
            keyboardType="numeric"
            mode="outlined"
            style={styles.customAmountInput}
            left={<TextInput.Icon icon="currency-inr" />}
          />
        </Animated.View>
      )}
    </View>
  );

  const renderPaymentMethods = () => (
    <View style={styles.paymentSection}>
      <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
        Payment Method
      </Text>
      
      <View style={styles.paymentMethodsList}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            onPress={() => setSelectedPaymentMethod(method.id)}
            style={[
              styles.paymentMethodItem,
              {
                backgroundColor: selectedPaymentMethod === method.id 
                  ? theme.colors.primaryContainer 
                  : theme.colors.surface,
                borderColor: selectedPaymentMethod === method.id 
                  ? theme.colors.primary 
                  : theme.colors.outline,
                borderWidth: selectedPaymentMethod === method.id ? 2 : 1,
              }
            ]}
          >
            <View style={styles.paymentMethodContent}>
              <Ionicons 
                name={method.icon as any} 
                size={24} 
                color={selectedPaymentMethod === method.id 
                  ? theme.colors.primary 
                  : theme.colors.onSurfaceVariant} 
              />
              <Text style={[
                styles.paymentMethodName,
                {
                  color: selectedPaymentMethod === method.id 
                    ? theme.colors.onPrimaryContainer 
                    : theme.colors.onSurface
                }
              ]}>
                {method.name}
              </Text>
            </View>
            {selectedPaymentMethod === method.id && (
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderDonorInfo = () => (
    <View style={styles.donorSection}>
      <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
        Your Information
      </Text>
      
      <TextInput
        label="Full Name *"
        value={donorName}
        onChangeText={setDonorName}
        mode="outlined"
        style={styles.input}
        left={<TextInput.Icon icon="account" />}
      />
      
      <TextInput
        label="Email Address *"
        value={donorEmail}
        onChangeText={setDonorEmail}
        mode="outlined"
        keyboardType="email-address"
        style={styles.input}
        left={<TextInput.Icon icon="email" />}
      />
      
      <TextInput
        label="Phone Number *"
        value={donorPhone}
        onChangeText={setDonorPhone}
        mode="outlined"
        keyboardType="phone-pad"
        style={styles.input}
        left={<TextInput.Icon icon="phone" />}
      />
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View style={[styles.modalContainer, animatedModalStyle]}>
          <Card style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}>
            <Card.Content style={styles.modalContent}>
              {/* Header */}
              <View style={styles.modalHeader}>
                <View style={styles.headerContent}>
                  <Ionicons name="heart" size={24} color={theme.colors.primary} />
                  <Text style={[styles.modalTitle, { color: theme.colors.onSurface }]}>
                    Support Sacred Ceremonies
                  </Text>
                </View>
                <IconButton
                  icon="close"
                  iconColor={theme.colors.onSurfaceVariant}
                  size={24}
                  onPress={onClose}
                />
              </View>

              <Text style={[styles.modalSubtitle, { color: theme.colors.onSurfaceVariant }]}>
                Your donation helps preserve and continue these sacred traditions
              </Text>

              <ScrollView 
                style={styles.scrollContent}
                showsVerticalScrollIndicator={false}
              >
                {renderAmountSelector()}
                {renderPaymentMethods()}
                {renderDonorInfo()}
              </ScrollView>

              {/* Footer */}
              <View style={styles.modalFooter}>
                <View style={styles.donationSummary}>
                  <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
                    Donation Amount:
                  </Text>
                  <Text style={[styles.summaryAmount, { color: theme.colors.primary }]}>
                    ₹{selectedAmount}
                  </Text>
                </View>
                
                <Button
                  mode="contained"
                  onPress={handlePayment}
                  loading={isProcessing}
                  disabled={isProcessing || selectedAmount < 1}
                  style={styles.donateButton}
                  labelStyle={styles.donateButtonLabel}
                >
                  {isProcessing ? 'Processing...' : 'Donate Now'}
                </Button>
              </View>
            </Card.Content>
          </Card>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxHeight: '90%',
  },
  modalCard: {
    borderRadius: 20,
    elevation: 8,
  },
  modalContent: {
    padding: 0,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_700Bold',
    marginLeft: 12,
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 20,
    marginBottom: 24,
  },
  scrollContent: {
    maxHeight: 400,
  },
  amountSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
    marginBottom: 16,
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amountChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 80,
    position: 'relative',
  },
  amountText: {
    fontSize: 14,
    fontFamily: 'Mukta_600SemiBold',
  },
  popularChip: {
    position: 'absolute',
    top: -8,
    right: -8,
    height: 20,
  },
  customAmountContainer: {
    marginTop: 16,
  },
  customAmountInput: {
    marginTop: 8,
  },
  paymentSection: {
    marginBottom: 24,
  },
  paymentMethodsList: {
    gap: 12,
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
  },
  paymentMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
    marginLeft: 12,
  },
  donorSection: {
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
  },
  modalFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: 16,
    marginTop: 16,
  },
  donationSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
  },
  summaryAmount: {
    fontSize: 20,
    fontFamily: 'Mukta_700Bold',
  },
  donateButton: {
    borderRadius: 12,
    paddingVertical: 8,
  },
  donateButtonLabel: {
    fontSize: 16,
    fontFamily: 'Mukta_700Bold',
  },
});
