/**
 * SettingsScreen.js
 * Appearance, Language, Shop Floor Standard Rates & Local Storage Management.
 * Faithful to Stitch Screen (75af58f46f2140ce8c286cd2adcbe6d4).
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppSettings } from '../context/AppSettingsContext';
import Card from '../components/Card';
import InputField from '../components/InputField';
import PillGroup from '../components/PillGroup';
import ActionButton from '../components/ActionButton';
import { clearAllQuotations } from '../storage/quotationStorage';

export default function SettingsScreen() {
  const { theme, t, settings, updateSettings, setLanguage, setTheme, resetSettings } = useAppSettings();
  const [showFaq, setShowFaq] = useState(false);

  const handleResetDefaults = () => {
    Alert.alert(
      t.btnResetDefaults,
      'Are you sure you want to reset all shop rates to factory defaults?',
      [
        { text: t.btnCancel, style: 'cancel' },
        {
          text: t.btnConfirm,
          style: 'destructive',
          onPress: async () => {
            await resetSettings();
            Alert.alert('Reset Complete', 'Default press rates have been restored.');
          }
        }
      ]
    );
  };

  const handleClearAllQuotes = () => {
    Alert.alert(
      t.clearQuotesTitle,
      t.clearQuotesMessage,
      [
        { text: t.btnCancel, style: 'cancel' },
        {
          text: t.btnConfirm,
          style: 'destructive',
          onPress: async () => {
            await clearAllQuotations();
            Alert.alert('Cleared', t.clearQuotesDone);
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.scrollContent}>
      {/* Appearance & Theme */}
      <Card>
        <View style={styles.cardHeaderRow}>
          <MaterialIcons name="palette" size={20} color={theme.colors.primaryContainer} />
          <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary }]}>
            {t.appearanceTheme}
          </Text>
        </View>

        <View style={styles.themeOptionsRow}>
          <TouchableOpacity
            onPress={() => setTheme('light')}
            style={[
              styles.themeTile,
              {
                backgroundColor: settings.theme === 'light' ? theme.colors.surfaceContainerLow : theme.colors.surfaceContainer,
                borderColor: settings.theme === 'light' ? theme.colors.primaryContainer : theme.colors.divider
              }
            ]}
          >
            <MaterialIcons name="light-mode" size={22} color={theme.colors.primaryContainer} />
            <Text style={[styles.themeTileText, { color: theme.colors.textPrimary }]}>{t.themeLight}</Text>
            {settings.theme === 'light' && (
              <MaterialIcons name="check" size={16} color={theme.colors.primaryContainer} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setTheme('dark')}
            style={[
              styles.themeTile,
              {
                backgroundColor: settings.theme === 'dark' ? theme.colors.surfaceContainerLow : theme.colors.surfaceContainer,
                borderColor: settings.theme === 'dark' ? theme.colors.primaryContainer : theme.colors.divider
              }
            ]}
          >
            <MaterialIcons name="dark-mode" size={22} color={theme.colors.primaryContainer} />
            <Text style={[styles.themeTileText, { color: theme.colors.textPrimary }]}>{t.themeDark}</Text>
            {settings.theme === 'dark' && (
              <MaterialIcons name="check" size={16} color={theme.colors.primaryContainer} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setTheme('system')}
            style={[
              styles.themeTile,
              {
                backgroundColor: settings.theme === 'system' ? theme.colors.surfaceContainerLow : theme.colors.surfaceContainer,
                borderColor: settings.theme === 'system' ? theme.colors.primaryContainer : theme.colors.divider
              }
            ]}
          >
            <MaterialIcons name="phone-android" size={22} color={theme.colors.primaryContainer} />
            <Text style={[styles.themeTileText, { color: theme.colors.textPrimary }]}>{t.themeSystem}</Text>
            {settings.theme === 'system' && (
              <MaterialIcons name="check" size={16} color={theme.colors.primaryContainer} />
            )}
          </TouchableOpacity>
        </View>
      </Card>

      {/* Language Selection */}
      <Card>
        <View style={styles.cardHeaderRow}>
          <MaterialIcons name="translate" size={20} color={theme.colors.primaryContainer} />
          <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary }]}>
            {t.languageChoice}
          </Text>
        </View>

        <PillGroup
          options={[
            { label: 'English', value: 'en' },
            { label: 'हिन्दी (Hindi)', value: 'hi' },
            { label: 'ગુજરાતી (Gujarati)', value: 'gu' }
          ]}
          selectedValue={settings.language || 'en'}
          onSelect={(lang) => setLanguage(lang)}
        />
      </Card>

      {/* Press Profile */}
      <Card>
        <View style={styles.cardHeaderRow}>
          <MaterialIcons name="storefront" size={20} color={theme.colors.primaryContainer} />
          <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary }]}>
            {t.pressProfile}
          </Text>
        </View>

        <InputField
          label={t.ownerName}
          value={settings.ownerName}
          onChangeText={(txt) => updateSettings({ ownerName: txt })}
          keyboardType="default"
        />

        <InputField
          label={t.pressName}
          value={settings.pressName}
          onChangeText={(txt) => updateSettings({ pressName: txt })}
          keyboardType="default"
        />

        <InputField
          label={t.pressLocation}
          value={settings.location}
          onChangeText={(txt) => updateSettings({ location: txt })}
          keyboardType="default"
        />

        <InputField
          label="Shop Contact Phone"
          value={settings.phone}
          onChangeText={(txt) => updateSettings({ phone: txt })}
          keyboardType="phone-pad"
        />
      </Card>

      {/* Default Press Rates */}
      <Card>
        <View style={styles.cardHeaderRow}>
          <MaterialIcons name="speed" size={20} color={theme.colors.primaryContainer} />
          <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary }]}>
            {t.defaultRatesTitle}
          </Text>
        </View>

        <InputField
          label={t.defaultPrintRate}
          value={settings.printRatePer1000PerColor}
          onChangeText={(txt) => updateSettings({ printRatePer1000PerColor: txt })}
          keyboardType="decimal-pad"
          unit="₹"
          showStepper
          step={25}
          min={0}
        />

        <InputField
          label={t.defaultPlateRate}
          value={settings.plateRate}
          onChangeText={(txt) => updateSettings({ plateRate: txt })}
          keyboardType="decimal-pad"
          unit="₹"
          showStepper
          step={25}
          min={0}
        />

        <InputField
          label={t.defaultMarkup}
          value={settings.profitPercentage}
          onChangeText={(txt) => updateSettings({ profitPercentage: txt })}
          keyboardType="decimal-pad"
          unit="%"
          showStepper
          step={5}
          min={0}
          max={99}
        />

        <InputField
          label={t.defaultWastage}
          value={settings.wastagePercent}
          onChangeText={(txt) => updateSettings({ wastagePercent: txt })}
          keyboardType="decimal-pad"
          unit="%"
          showStepper
          step={1}
          min={0}
        />

        <InputField
          label={t.defaultCutting}
          value={settings.cuttingTotal}
          onChangeText={(txt) => updateSettings({ cuttingTotal: txt })}
          keyboardType="decimal-pad"
          unit="₹"
          showStepper
          step={50}
          min={0}
        />
      </Card>

      {/* Collapsible Help & Calculation Guide (FAQ) */}
      <Card>
        <TouchableOpacity
          onPress={() => setShowFaq(!showFaq)}
          activeOpacity={0.7}
          style={styles.faqHeaderRow}
        >
          <View style={styles.faqTitleGroup}>
            <MaterialIcons name="help-outline" size={20} color={theme.colors.primaryContainer} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary }]}>
                {t.faqTitle}
              </Text>
              <Text style={[styles.faqSubtitle, { color: theme.colors.textSecondary }]}>
                {t.faqSubtitle}
              </Text>
            </View>
          </View>
          <MaterialIcons
            name={showFaq ? 'expand-less' : 'expand-more'}
            size={22}
            color={theme.colors.primaryContainer}
          />
        </TouchableOpacity>

        {showFaq && (
          <View style={[styles.faqList, { borderTopColor: theme.colors.divider }]}>
            {(t.faqItems || []).map((item, idx) => (
              <View
                key={`faq-${idx}`}
                style={[
                  styles.faqItem,
                  idx < t.faqItems.length - 1 && {
                    borderBottomColor: theme.colors.divider,
                    borderBottomWidth: 1
                  }
                ]}
              >
                <Text style={[styles.faqQuestion, { color: theme.colors.textPrimary }]}>
                  {item.q}
                </Text>
                <Text style={[styles.faqAnswer, { color: theme.colors.textSecondary }]}>
                  {item.a}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Card>

      {/* Local Storage Actions */}
      <Card>
        <Text style={[styles.cardHeaderTitle, { color: theme.colors.textPrimary, marginBottom: 8 }]}>
          Data Management
        </Text>

        <ActionButton
          title={t.btnClearAllQuotes}
          icon="delete-sweep"
          variant="outline"
          onPress={handleClearAllQuotes}
        />

        <ActionButton
          title={t.btnResetDefaults}
          icon="restart-alt"
          variant="danger"
          onPress={handleResetDefaults}
          style={{ marginTop: 8 }}
        />
      </Card>

      {/* Subtle Version Footer */}
      <View style={styles.versionFooter}>
        <Text style={[styles.versionText, { color: theme.colors.textMuted }]}>
          SmartCost Press v1.0.0 • 100% Offline
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  scrollContent: {
    padding: 14,
    paddingTop: 10,
    paddingBottom: 32
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10
  },
  cardHeaderTitle: {
    fontSize: 14,
    fontWeight: '700'
  },
  themeOptionsRow: {
    flexDirection: 'row',
    gap: 8
  },
  themeTile: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    gap: 4
  },
  themeTileText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center'
  },
  faqHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8
  },
  faqTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1
  },
  faqSubtitle: {
    fontSize: 11,
    marginTop: 1
  },
  faqList: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1
  },
  faqItem: {
    paddingVertical: 8
  },
  faqQuestion: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 3
  },
  faqAnswer: {
    fontSize: 12,
    lineHeight: 17
  },
  versionFooter: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 4
  },
  versionText: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.3
  }
});

