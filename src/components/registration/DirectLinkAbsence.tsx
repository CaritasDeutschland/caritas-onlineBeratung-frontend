import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, ButtonItem, BUTTON_TYPES } from '../button/Button';
import { Text } from '../text/Text';
import { Headline } from '../headline/Headline';
import { useAppConfig } from '../../hooks/useAppConfig';
import './directLinkAbsence.styles';

interface DirectLinkAbsenceProps {
	absenceMessage?: string;
	onContinue: () => void;
}

export const DirectLinkAbsence = ({
	absenceMessage,
	onContinue
}: DirectLinkAbsenceProps) => {
	const { t: translate } = useTranslation();
	const settings = useAppConfig();

	const continueButton: ButtonItem = {
		label: translate('registration.directLinkAbsence.continueButtonLabel'),
		type: BUTTON_TYPES.PRIMARY
	};

	const findOtherButton: ButtonItem = {
		label: translate('registration.directLinkAbsence.findOtherButtonLabel'),
		type: BUTTON_TYPES.SECONDARY
	};

	return (
		<div className="registrationDirectLinkAbsence">
			<Headline
				text={translate('registration.directLinkAbsence.headline')}
				semanticLevel="2"
			/>
			{absenceMessage && (
				// the absence message is free text of the consultant, so it is
				// rendered as plain text (no HTML)
				<p
					className="registrationDirectLinkAbsence__message"
					data-cy="direct-link-absence-message"
				>
					{absenceMessage}
				</p>
			)}
			<Text
				text={translate('registration.directLinkAbsence.description')}
				type="standard"
			/>
			<div className="registrationDirectLinkAbsence__buttons">
				<Button
					item={continueButton}
					testingAttribute="direct-link-absence-continue"
					buttonHandle={onContinue}
				/>
				<Button
					item={findOtherButton}
					testingAttribute="direct-link-absence-find-other"
					buttonHandle={() => {
						window.location.href = settings.urls.toRegistration;
					}}
				/>
			</div>
		</div>
	);
};
