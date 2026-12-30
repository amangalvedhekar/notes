import { XStack, Paragraph, IconName, Icon } from '../atoms';

export type FeedbackMessageBase = {
  message: string;
  testID: string;
};

export type FeedbackMessageProps = FeedbackMessageBase & {
  centered?: boolean;
  type: IconName;
};

export const FeedbackMessage = ({
  centered = false,
  message,
  type,
  testID,
}: FeedbackMessageProps) => {

  return (
    <XStack
      alignItems="center"
      gap="$2"
      justifyContent={centered ? 'center' : undefined}
      width={centered ? '100%' : undefined}
    >
      <XStack width={24} minWidth={24} justifyContent="center" alignItems="center">
        <Icon name={type} testID={`${testID}-icon`} />
      </XStack>
      <XStack flex={centered ? undefined : 1}>
        <Paragraph
          flexShrink={1}
          textAlign={centered ? 'center' : undefined}
          testID={`${testID}-msg`}
        >
          {message}
        </Paragraph>
      </XStack>
    </XStack>
  );
};
