import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

// Form validation
import * as Yup from 'yup'
import { Formik } from 'formik'
import BouncyCheckbox from 'react-native-bouncy-checkbox'

/* =======================
   Yup Validation Schema
======================= */
const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
    .typeError('Password length must be a number')
    .min(4, 'Should be min of 4 characters')
    .max(16, 'Should be max of 16 characters')
    .required('Length is required'),
})

export default function App() {
  const [password, setPassword] = useState('')
  const [isPassGenerated, setIsPassGenerated] = useState(false)

  const [lowerCase, setLowerCase] = useState(true)
  const [upperCase, setUpperCase] = useState(false)
  const [numbers, setNumbers] = useState(false)
  const [symbols, setSymbols] = useState(false)

  /* =======================
     Password Generator
  ======================= */
  const generatePasswordString = (passwordLength: number) => {
    let characterList = ''

    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz'
    const digitChars = '0123456789'
    const specialChars = '!@#$&^%*()_+'

    if (upperCase) characterList += upperCaseChars
    if (lowerCase) characterList += lowerCaseChars
    if (numbers) characterList += digitChars
    if (symbols) characterList += specialChars

    if (characterList.length === 0) {
      return
    }

    const passwordResult = createPassword(characterList, passwordLength)
    setPassword(passwordResult)
    setIsPassGenerated(true)
  }

  const createPassword = (characters: string, passwordLength: number) => {
    let result = ''
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.floor(
        Math.random() * characters.length
      )
      result += characters.charAt(characterIndex)
    }
    return result
  }

  const resetPasswordState = () => {
    setPassword('')
    setIsPassGenerated(false)
    setLowerCase(true)
    setUpperCase(false)
    setNumbers(false)
    setSymbols(false)
  }
  console.log(password)

  return (
    <SafeAreaProvider>
      <ScrollView keyboardShouldPersistTaps="handled">
        <SafeAreaView>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Password Generator</Text>
            <Formik
              initialValues={{ passwordLength: '' }}
              validationSchema={PasswordSchema}
              onSubmit={(values) => {
                generatePasswordString(Number(values.passwordLength))
              }}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                handleReset,
              }) => (
                <>
                  {/* Password Length */}
                  <View style={styles.inputWrapper}>
                    <View style={styles.inputColumn}>
                      <Text style={styles.heading}>Password Length</Text>
                      {touched.passwordLength && errors.passwordLength && (
                        <Text style={styles.errorText}>{errors.passwordLength}</Text>
                      )}
                      <TextInput
                        style={styles.inputStyle}
                        value={values.passwordLength}
                        onChangeText={handleChange('passwordLength')}
                        placeholder="Ex. 8"
                        keyboardType="numeric"
                      />
                      {touched.passwordLength &&
                        errors.passwordLength && (
                          <Text style={styles.errorText}>
                            {errors.passwordLength}
                          </Text>
                        )}
                    </View>
                  </View>

                  {/* Checkboxes */}
                  <View style={styles.inputWrapper}>
                    <BouncyCheckbox
                      isChecked={lowerCase}
                      text="Include Lowercase"
                      onPress={setLowerCase}
                    />
                  </View>

                  <View style={styles.inputWrapper}>
                    <BouncyCheckbox
                      isChecked={upperCase}
                      text="Include Uppercase"
                      onPress={setUpperCase}
                    />
                  </View>

                  <View style={styles.inputWrapper}>
                    <BouncyCheckbox
                      isChecked={numbers}
                      text="Include Numbers"
                      onPress={setNumbers}
                    />
                  </View>

                  <View style={styles.inputWrapper}>
                    <BouncyCheckbox
                      isChecked={symbols}
                      text="Include Symbols"
                      onPress={setSymbols}
                    />
                  </View>

                  {/* Buttons */}
                  <View style={styles.formActions}>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={handleSubmit}
                    >
                      <Text style={styles.primaryBtnTxt}>
                        Generate
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.secondaryBtn}
                      onPress={() => {
                        handleReset()
                        resetPasswordState()
                      }}
                    >
                      <Text style={styles.secondaryBtnTxt}>
                        Reset
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* Generated Password */}
                  {isPassGenerated ? (
          <View style={[styles.card, styles.cardElevated]}>
            {/* <Text style={styles.subTitle}>Result:</Text> */}
            <Text style={styles.description}>Long Press to copy</Text>
            <Text selectable={true} style={styles.generatedPassword}>{password}</Text>
          </View>
        ) : null}
                </>
              )}
            </Formik>
          </View>
        </SafeAreaView>
      </ScrollView>
    </SafeAreaProvider>
  )
}

/* =======================
   Styles
======================= */
const styles = StyleSheet.create({
  formContainer: {
    margin: 8,
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 15,
    color:"white"
  },
    subTitle: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: '#758283',
    marginBottom: 8,
  },
  heading: {
    fontSize: 15,
    color:"white"
  },
  inputWrapper: {
    marginBottom: 15,
    alignItems: 'flex-start',
  
  },
  inputColumn: {
    flexDirection: 'column',
  },
  inputStyle: {
    padding: 8,
    width: '40%',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#16213e',
  },
  errorText: {
    fontSize: 12,
    color: '#ff0d10',
    marginTop: 4,
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  primaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#5DA3FA',
  },
  primaryBtnTxt: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#CAD5E2',
  },
  secondaryBtnTxt: {
    textAlign: 'center',
  },
  card: {
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
  },
  cardElevated: {
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  generatedPassword: {
    fontSize: 22,
    textAlign: 'center',
    color: '#000',
  },
})
