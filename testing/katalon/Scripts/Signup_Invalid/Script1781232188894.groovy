import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling as FailureHandling

// Open Browser and navigate to localized web server
WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')

WebUI.comment('Navigate to Registration View')
WebUI.click(findTestObject('Object Repository/Home_Page/button_Join'))

WebUI.comment('Filling User Registration Form with invalid inputs')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Username'), 'test')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Email'), 'invalid-email-syntax')
// Leave Password blank to trigger required validation
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Password'), '')

WebUI.comment('Attempt submission')
WebUI.click(findTestObject('Object Repository/Signup_Page/button_CreateAccount'))

WebUI.comment('Verify we are still on the registration page (submit blocked)')
WebUI.verifyElementPresent(findTestObject('Object Repository/Signup_Page/button_CreateAccount'), 5)

WebUI.closeBrowser()
