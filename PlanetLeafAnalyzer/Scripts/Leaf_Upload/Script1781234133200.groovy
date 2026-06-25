import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.configuration.RunConfiguration as RunConfiguration
import com.kms.katalon.core.model.FailureHandling as FailureHandling

WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')

// تسجيل الدخول أولاً كشرط أساسي
WebUI.click(findTestObject('Object Repository/Home_Page/button_Login'))
WebUI.setText(findTestObject('Object Repository/Login_Page/input_Email'), 'katalon_valid_test@example.com')
WebUI.setText(findTestObject('Object Repository/Login_Page/input_Password'), 'Password123')
WebUI.click(findTestObject('Object Repository/Login_Page/button_SignIn'))
WebUI.waitForElementPresent(findTestObject('Object Repository/Home_Page/button_Logout'), 5)

// الذهاب لصفحة الفحص
WebUI.click(findTestObject('Object Repository/Home_Page/button_StartDiagnosis'))

// اختيار جوافة عبر العنصر القابل للنقر فعلياً
WebUI.waitForElementVisible(findTestObject('Object Repository/Upload_Page/radio_Guava'), 10)
WebUI.waitForElementClickable(findTestObject('Object Repository/Upload_Page/radio_Guava'), 10)
WebUI.scrollToElement(findTestObject('Object Repository/Upload_Page/radio_Guava'), 5)
WebUI.click(findTestObject('Object Repository/Upload_Page/radio_Guava'))

// رفع الصورة الملحقة بالمشروع
String projectPath = RunConfiguration.getProjectDir()
String absoluteImagePath = projectPath + '/sample_leaf.png'
WebUI.uploadFile(findTestObject('Object Repository/Upload_Page/input_File'), absoluteImagePath)

// بدء الفحص
WebUI.waitForElementClickable(findTestObject('Object Repository/Upload_Page/button_Analyze'), 10)
WebUI.click(findTestObject('Object Repository/Upload_Page/button_Analyze'))

// التحقق من ظهور النتيجة
WebUI.waitForElementPresent(findTestObject('Object Repository/Upload_Page/results_Container'), 10)
WebUI.verifyElementPresent(findTestObject('Object Repository/Upload_Page/results_Text'), 5)

WebUI.closeBrowser()
